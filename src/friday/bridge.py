from friday.database.security import auth_headers
from friday.database.models import User
from livekit.agents.utils import images
from uuid import uuid5, NAMESPACE_URL
from langgraph_sdk import get_client
from friday.agent.context import Ctx
from typing import Any
import base64
import os


ContentBlock = dict[str, Any]
client = get_client(url=os.getenv("AEGRA_URL", "http://localhost:2026"))

def thread_for(user_id: int, channel: str) -> str:
    return str(uuid5(NAMESPACE_URL, f"friday/{channel}/{user_id}"))

def _as_text(content) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "".join(
            b.get("text", "")
            for b in content
            if isinstance(b, dict) and b.get("type", "text") == "text"
        )
    return str(content)

def to_content(text: str, frames: list):
    message = [
        {"type": "text", "text": text},
    ]
    for frame in frames:
        jpg = images.encode(frame, images.EncodeOptions(resize_options=images.ResizeOptions(1024, 1024, "scale_aspect_fit")))
        url = "data:image/jpeg;base64," + base64.b64encode(jpg).decode()
        message.append({"type": "image_url", "image_url": {"url": url}})
    return message

async def ask(user: User, channel: str, content: str | list[ContentBlock]) -> str:
    """Identify → Ctx → thread → run. Every channel calls this."""
    thread_id = thread_for(user.id, channel)
    headers = auth_headers(user.id)
    await client.threads.create(
        thread_id=thread_id,
        if_exists="do_nothing",
        metadata={"user_id": user.id, "channel": channel},
        headers=headers
    )
    result = await client.runs.wait(
        thread_id=thread_id,
        assistant_id="friday",
        input={"messages": [{"role": "human", "content": content}]},
        context=Ctx(user=user, channel=channel).model_dump(mode="json"),
        headers=headers,
        multitask_strategy="enqueue"
    )
    return  _as_text(result["messages"][-1]["content"]) or "(no reply)"

async def ask_stream(user: User, channel: str, content: str | list[ContentBlock], thread_id: str | None = None) -> str:
    thread_id = thread_id or thread_for(user.id, channel)
    headers = auth_headers(user.id)
    sleep = False
    await client.threads.create(
        thread_id=thread_id,
        if_exists="do_nothing",
        metadata={"user_id": user.id, "channel": channel},
        headers=headers
    )
    async for chunk in client.runs.stream(
        thread_id=thread_id,
        assistant_id="friday",
        input={"messages": [{"role": "human", "content": content}]},
        context=Ctx(user=user, channel=channel).model_dump(mode="json"),
        headers=headers,
        multitask_strategy="interrupt",
        stream_mode="messages-tuple"
    ):
        if chunk.event != "messages":
            continue
        msg, meta = chunk.data
        if msg.get("type") == "ToolMessageChunk":
            if msg.get("name") == "sleep":
                sleep = True
            continue
        elif msg.get("type") != "AIMessageChunk":
            continue
        yield _as_text(msg["content"]), sleep
