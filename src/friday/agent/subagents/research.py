from deepagents.backends import CompositeBackend, StateBackend, FilesystemBackend
from langchain.agents.middleware import ModelFallbackMiddleware
from friday.agent.middleware import tool_errors_as_messages
from friday.agent.prompts import RESEARCH_SYSTEM_PROMPT
from friday.agent.subagents import async_subagent
from friday.agent.tools import research_tools
from deepagents import create_deep_agent
from friday.config import cfg

research_graph = create_deep_agent(
    model=cfg.models.researcher,
    system_prompt=RESEARCH_SYSTEM_PROMPT,
    middleware=[
        *([ModelFallbackMiddleware(*cfg.models.fallbacks)] if cfg.models.fallbacks else []),
        tool_errors_as_messages
    ],
    backend = CompositeBackend(
        default=StateBackend(),
        routes={
            "/workspace/": FilesystemBackend(root_dir="./workspace", virtual_mode=True),
            "/skills/": FilesystemBackend(root_dir="./skills", virtual_mode=True),
        }
    ),
    skills=["/skills/"],
    tools=research_tools,
    name="researcher",
)

research_agent_async = async_subagent(
    "researcher-async", "researcher",
    "Web research in the background: many sources, comparisons, reports. "
    "Returns a task id; the result arrives later as a [Subagent done <task_id>] message."
)