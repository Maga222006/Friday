from langchain.agents.middleware import ModelFallbackMiddleware
from friday.agent.middleware import tool_errors_as_messages
from langchain_quickjs import CodeInterpreterMiddleware
from friday.agent.subagents import async_subagent
from friday.agent.tools import general_tools
from deepagents import create_deep_agent
from friday.config import cfg


general_graph = create_deep_agent(
    model=cfg.models.primary,
    tools=general_tools,
    middleware=[
        *([ModelFallbackMiddleware(*cfg.models.fallbacks)] if cfg.models.fallbacks else []),
        CodeInterpreterMiddleware(fs=True, ptc=[getattr(t, "name", None) or t.__name__ for t in general_tools]),
        tool_errors_as_messages,
    ],
    name="general"
)

general_agent_async = async_subagent(
    "general_async", "general",
    "Long multi-step background work that isn't web research."
)