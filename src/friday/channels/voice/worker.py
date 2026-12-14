from livekit.agents import Agent, AgentSession, JobContext, WorkerOptions, cli, room_io
from livekit.plugins import langchain, silero, noise_cancellation
from langchain_core.messages import AIMessageChunk, HumanMessage
from friday.database.security import auth_headers
from langgraph.pregel.remote import RemoteGraph
from friday.bridge import thread_for, _as_text
from friday.database.db import get_user
from friday.agent.context import Ctx
from livekit.plugins import openai
from dotenv import load_dotenv
from friday.config import cfg
import datetime
import asyncio
import logging
import os

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("friday.voice")

AEGRA_URL = os.getenv("AEGRA_URL", "http://localhost:2026")
CHANNEL = "voice"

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

class VoiceRemoteGraph(RemoteGraph):

    def __init__(self, *args, thread_id: str, metadata: dict, **kwargs):
        super().__init__(*args, **kwargs)
        self.thread_id, self.metadata = thread_id, metadata

    async def astream(self, input, *args, **kwargs):
        said = [m for m in input.get("messages", [])[-1:] if isinstance(m, HumanMessage)]
        if not said:
            return
        await self.client.threads.create(thread_id=self.thread_id, if_exists="do_nothing", metadata=self.metadata)
        async for item in super().astream({"messages": said}, *args, **kwargs):
            if isinstance(item, tuple) and len(item) == 2 and isinstance(item[0], dict):
                msg, meta = item
                if not str(msg.get("type", "")).lower().startswith("ai"):
                    continue
                item = (AIMessageChunk(content=msg.get("content", ""), id=msg.get("id")), meta)
            yield item

async def speak_schedules(session: AgentSession, thread_id: str, client) -> None:
    seen = None
    while True:
        await asyncio.sleep(5)
        try:
            msgs = ((await client.threads.get_state(thread_id)).get("values") or {}).get("messages", [])
        except Exception:
            continue
        last = msgs[-1] if msgs else {}
        asked = next((m for m in reversed(msgs) if m["type"] == "human"), {})
        reply = _as_text(last.get("content", "")).strip()
        if (seen and last.get("id") != seen and last.get("type") == "ai"
                and str(asked.get("content", "")).startswith(("[Scheduled", "[Subagent done")) and reply not in ("", "-")):
            session.say(reply, add_to_chat_ctx=False)
        seen = last.get("id") or seen

async def entrypoint(ctx: JobContext) -> None:
    await ctx.connect()
    room_mic = ctx.is_fake_job()
    if room_mic:
        async def _exit():
            os._exit(1)
        ctx.add_shutdown_callback(_exit)
        user = await get_user(int(os.getenv("VOICE_USER_ID", "1")))
        thread_id = thread_for(user.id, CHANNEL)
    else:
        try:
            participant = await ctx.wait_for_participant()
        except RuntimeError:
            return
        identity = participant.identity or ""
        user = identity.startswith("user-") and await get_user(int(identity.removeprefix("user-")))
        if not user:
            logger.warning("unknown participant %r, not joining", identity)
            return
        thread_id = participant.attributes.get("thread_id") or thread_for(user.id, CHANNEL)

    graph = VoiceRemoteGraph(
        "friday", url=AEGRA_URL, thread_id=thread_id,
        metadata={"user_id": user.id, "channel": CHANNEL},
        headers=auth_headers(user.id, datetime.timedelta(hours=12))
    )
    session = AgentSession(
        vad=silero.VAD.load(min_speech_duration=0.2),
        stt=make_stt(cfg.voice.stt),
        tts=make_tts(cfg.voice.tts),
        llm=langchain.LLMAdapter(
            graph=graph,
            config={"configurable": {"thread_id": thread_id}},
            context=Ctx(user=user, channel=CHANNEL).model_dump(mode="json"),
        ),
        turn_handling={"preemptive_generation": {"enabled": False}},
    )
    if room_mic:
        session.on("close", lambda ev: os._exit(1))

    await session.start(
        room=ctx.room,
        agent=Agent(instructions="Speak naturally and briefly. No markdown, no lists."),
        room_options=room_io.RoomOptions(
            audio_input=room_io.AudioInputOptions(noise_cancellation=noise_cancellation.BVC()),
        )
    )
    task = asyncio.create_task(speak_schedules(session, thread_id, graph.client))

    async def _stop():
        task.cancel()
    ctx.add_shutdown_callback(_stop)

if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint))