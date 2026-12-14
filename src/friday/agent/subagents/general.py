from deepagents.middleware.subagents import DEFAULT_SUBAGENT_PROMPT
from langchain.agents.middleware import ModelFallbackMiddleware
from friday.agent.middleware import tool_errors_as_messages
from langchain_quickjs import CodeInterpreterMiddleware
from friday.agent.subagents import async_subagent
from friday.agent.tools import general_tools
from friday.agent.backend import build_backend
from deepagents import create_deep_agent
from friday.config import cfg

general_graph = create_deep_agent(
    model=cfg.models.primary,
    tools=general_tools,
    system_prompt=DEFAULT_SUBAGENT_PROMPT,
    middleware=[
        *([ModelFallbackMiddleware(*cfg.models.fallbacks)] if cfg.models.fallbacks else []),
        CodeInterpreterMiddleware(fs=True, ptc=[getattr(t, "name", None) or t.__name__ for t in general_tools]),
        tool_errors_as_messages,
    ],
    backend=build_backend(),
    skills=["/skills/"],
    name="general"
)

general_agent_async = async_subagent(
    "general-purpose-async", "general",
    "Long multi-step background work that isn't web research."
)