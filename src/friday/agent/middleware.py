
from langchain.agents.middleware import ModelRequest, before_agent, dynamic_prompt, wrap_tool_call
from langchain_core.messages import ToolMessage
from friday.agent.prompts import SYSTEM_PROMPT
from friday.database.security import SYSTEM
from langgraph.errors import GraphBubbleUp
from langchain.agents import AgentState
from langgraph.config import get_config
from friday.database.db import get_user
from langgraph.runtime import Runtime
from friday.agent.context import Ctx
from zoneinfo import ZoneInfo
import datetime

def _identity() -> str | None:
    u = get_config()["configurable"].get("langgraph_auth_user")
    return u.get("identity") if isinstance(u, dict) else getattr(u, "identity", None)

@before_agent
async def bind_user(state: AgentState, runtime: Runtime[Ctx]) -> AgentState:
    """Overwrite client-supplied context.user with the authenticated caller's DB row."""
    identity = _identity()
    if not identity or identity == SYSTEM:
        raise PermissionError("friday graph needs an authenticated user")
    user = await get_user(int(identity))
    if user is None:
        raise PermissionError(f"user {identity} no longer exists")
    runtime.context.user = user

@wrap_tool_call
async def tool_errors_as_messages(request, handler):
    try:
        return await handler(request)
    except GraphBubbleUp:
        raise
    except Exception as e:
        return ToolMessage(f"{request.tool_call['name']} failed: {e}",
                           tool_call_id=request.tool_call['id'], status="error")

@dynamic_prompt
def system_prompt(request: ModelRequest) -> str:
    user = request.runtime.context.user
    location = user.location
    tz = location.timezone if location and location.timezone else "UTC"
    prompt = (
        f"{SYSTEM_PROMPT}"
        f"You are speaking with {user.username}.\n"
        f"Location: {location.name if location else 'unknown'} "
        f"(timezone {location.timezone if location and location.timezone else 'UTC'})."
        f"Today is {datetime.datetime.now(ZoneInfo(tz)):%A, %d %B %Y}."
    )
    if request.runtime.context.channel == "telegram":
        prompt += "\nOn scheduled runs and [Subagent done] messages nobody is waiting: send the result with push_on_telegram."
    elif request.runtime.context.channel == "voice":
        prompt += "\nYou are speaking out loud: short sentences, no markdown, no lists."
    return prompt