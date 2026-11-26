from langchain.agents.middleware import ModelRequest, dynamic_prompt, wrap_tool_call, after_agent
from friday.agent.chunking import chunk_threads
from langchain_core.messages import ToolMessage
from friday.agent.prompts import SYSTEM_PROMPT
from langgraph.errors import GraphBubbleUp
from langchain.agents import AgentState
from langgraph.runtime import Runtime
from friday.agent.context import Ctx
from zoneinfo import ZoneInfo
import datetime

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

@after_agent
async def after_run(state: AgentState, runtime: Runtime[Ctx]) -> AgentState:
    await chunk_threads(state=state, runtime=runtime)
    return {"skills_metadata": None}