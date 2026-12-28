from langchain.agents.middleware import ModelRequest, wrap_tool_call, after_agent, before_agent, \
    ModelResponse, wrap_model_call
from langchain_core.messages import ToolMessage, HumanMessage, SystemMessage
from friday.agent.chunking import chunk_threads
import asyncio, base64, mimetypes, re, datetime
from langgraph.errors import GraphBubbleUp
from langchain.agents import AgentState
from langgraph.runtime import Runtime
from friday.agent.context import Ctx
from collections.abc import Callable
from zoneinfo import ZoneInfo
from pathlib import Path

@wrap_tool_call
async def tool_errors_as_messages(request, handler):
    try:
        return await handler(request)
    except GraphBubbleUp:
        raise
    except Exception as e:
        return ToolMessage(f"{request.tool_call['name']} failed: {e}",
                           tool_call_id=request.tool_call['id'], status="error")

@wrap_model_call
async def system_prompt(request: ModelRequest, handler: Callable[[ModelRequest], ModelResponse]) -> ModelResponse:
    user = request.runtime.context.user
    location = user.location
    timezone = location.timezone if location and location.timezone else "UTC"
    channel_prompt = {
        "telegram": "On scheduled runs and [Subagent done] messages nobody is waiting: send the result with push_on_telegram.",
        "voice": "You are speaking out loud: short sentences, no markdown, no lists. "
         "Images are frames from the user's camera or screen while they spoke, oldest first.",
        "web": "You are chatting through the web app."
    }
    prompt = (
        "\n\n"
        f"You are speaking with {user.username}.\n"
        f"Location: {location.name if location else 'unknown'} "
        f"(timezone {timezone}).\n"
        f"Today is {datetime.datetime.now(ZoneInfo(timezone)):%A, %d %B %Y}.\n"
        f"{channel_prompt.get(request.runtime.context.channel, channel_prompt['web'])}"
    )
    new_content = list(request.system_message.content_blocks) + [{"type": "text", "text": prompt}]
    new_system_message = SystemMessage(new_content)
    return await handler(request.override(system_message=new_system_message))


@after_agent
async def after_run(state: AgentState, runtime: Runtime[Ctx]) -> AgentState:
    await chunk_threads(state=state, runtime=runtime)
    return {"skills_metadata": None}

UPLOADS = "/app/home/uploads"
SAVED_MARK = "[Attached files saved to:"

def _media(b) -> tuple[bytes, str, str | None] | None:
    """(bytes, mime, filename) of an inline base64 block (Telegram v1 or web blocks)."""
    if not isinstance(b, dict) or b.get("source_type") == "url":
        return None
    data, mime = b.get("base64") or b.get("data"), b.get("mime_type") or "application/octet-stream"
    if b.get("type") == "image_url":
        data = b["image_url"]["url"] if isinstance(b["image_url"], dict) else b["image_url"]
    if not isinstance(data, str):
        return None
    if data.startswith("data:"):
        head, data = data.split(",", 1)
        mime = head[5:].split(";")[0] or mime
    elif b.get("type") == "image_url":
        return None  # plain http url
    name = (b.get("metadata") or {}).get("filename") or b.get("filename")
    return base64.b64decode(data), mime, name

@before_agent
async def save_uploads(state: AgentState, runtime: Runtime[Ctx]):
    """Write media from the new human message to /uploads/ and tell the agent the paths."""
    msg = state["messages"][-1] if state["messages"] else None
    if runtime.context.channel == "voice":
        return None
    if not isinstance(msg, HumanMessage) or isinstance(msg.content, str):
        return None
    if any(isinstance(b, dict) and str(b.get("text", "")).startswith(SAVED_MARK) for b in msg.content):
        return None  # already saved (regenerate)
    files = []
    for i, b in enumerate(msg.content):
        if not (m := _media(b)):
            continue
        raw, mime, name = m
        name = re.sub(r"[^\w.-]", "_", name or f"file{i}{mimetypes.guess_extension(mime) or '.bin'}")
        files.append((UPLOADS / f"{(msg.id or 'msg')[:8]}_{name}", raw))
    if not files:
        return None
    def write():
        UPLOADS.mkdir(parents=True, exist_ok=True)
        for path, raw in files:
            path.write_bytes(raw)
    await asyncio.to_thread(write)
    note = SAVED_MARK + " " + ", ".join(f"/uploads/{p.name}" for p, _ in files) + "]"
    return {"messages": [msg.model_copy(update={"content": [*msg.content, {"type": "text", "text": note}]})]}
