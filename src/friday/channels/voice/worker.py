import numpy as np
from livekit.agents import Agent, AgentSession, AgentServer, JobContext, llm, cli, room_io
from livekit.plugins import langchain, silero, openai, noise_cancellation
from friday.bridge import ask_stream, thread_for, to_content
from friday.database.db import get_user
from dotenv import load_dotenv
from friday.config import cfg
from collections import deque
import time

load_dotenv()

server = AgentServer()

def make_stt(c):
    if isinstance(c, str):
        return c
    return openai.STT(
        base_url=c.base_url,
        api_key=c.api_key,
        model=c.model,
        temperature=0.0,
        detect_language=True
    )

def make_tts(c):
    if isinstance(c, str):
        return c
    openai.tts.AUDIO_STREAM_MODELS.add(c.model)
    return openai.TTS(
        base_url=c.base_url,
        api_key=c.api_key,
        model=c.model,
        response_format="pcm",
        **({"voice": c.voice} if c.voice else {})
    )

class FridayVoice(Agent):
    def __init__(self, instructions, thread_id, user, channel):
        super().__init__(instructions=instructions)
        self.thread_id = thread_id
        self.user = user
        self.channel = channel
        self.frames = deque(maxlen=40)

    def see(self, frame, session) -> bool:
        now = time.time()
        if not self.frames or now - self.frames[-1][0] >= 0.5:
            self.frames.append((now, frame))
        return False

    def get_frames(self, start, end):
        frames = [f for t, f in self.frames if start <= t <= end]
        idx = np.linspace(0, len(frames) - 1, len(frames) // 11 + 2).astype(int)
        return [frame for i, frame in enumerate(frames) if i in idx]


    async def llm_node(self, chat_ctx: llm.ChatContext, *_) -> str:
        msg = chat_ctx.messages()[-1]
        text = msg.text_content
        start = msg.metrics.get("started_speaking_at", 0)
        end = msg.metrics.get("stopped_speaking_at", time.time())
        frames = self.get_frames(start, end)
        self.frames.clear()
        async for chunk, sleep in ask_stream(
                user=self.user,
                channel=self.channel,
                thread_id=self.thread_id,
                content=to_content(text, frames) if frames else text,
        ):
            if sleep:
                self.session.shutdown()
            yield chunk


@server.rtc_session()
async def entrypoint(ctx: JobContext):
    channel="voice"
    participant = await ctx.wait_for_participant()
    user = await get_user(int(participant.identity.removeprefix("user-")))
    thread_id = participant.attributes.get("thread_id") or thread_for(user.id, channel)
    agent = FridayVoice(
        instructions="Be friendly, concise and performative.",
        user=user,
        thread_id=thread_id,
        channel=channel,
    )

    session = AgentSession(
        vad=silero.VAD.load(min_speech_duration=0.2, min_silence_duration=0.35),
        stt=make_stt(cfg.voice.stt),
        llm=langchain.LLMAdapter(graph=None),
        tts=make_tts(cfg.voice.tts),
        turn_handling={"preemptive_generation": {"enabled": False}},
        user_away_timeout=100,
        video_sampler=agent.see
    )

    @session.on("user_state_changed")
    def on_user(ev):
        if ev.new_state == "away":
            session.shutdown()

    await session.start(
        room=ctx.room,
        agent=agent,
        room_options=room_io.RoomOptions(
            audio_input=room_io.AudioInputOptions(
                noise_cancellation=noise_cancellation.BVC(),
            ),
            delete_room_on_close=True,
            video_input=True
        )
    )

if __name__ == "__main__":
    cli.run_app(server)

