"""Main Friday graph. Must expose a module-level `graph` object."""
from deepagents import GeneralPurposeSubagentProfile, HarnessProfile, register_harness_profile
from friday.agent.middleware import system_prompt, tool_errors_as_messages, bind_user
from deepagents.backends import CompositeBackend, StateBackend, LocalShellBackend
from friday.agent.subagents.research import research_agent_async
from langchain.agents.middleware import ModelFallbackMiddleware, ContextEditingMiddleware, ClearToolUsesEdit
from langchain_mcp_adapters.client import MultiServerMCPClient
from friday.agent.subagents.general import general_agent_async
from langchain_quickjs import CodeInterpreterMiddleware
from deepagents import create_deep_agent
from friday.agent.context import Ctx
from friday.agent.tools import tools
from friday.config import load_cfg
from dotenv import load_dotenv
import logging

load_dotenv()
logger = logging.getLogger(__name__)

async def mcp_tools():
    cfg = load_cfg()
    if cfg.mcp:
        try:
            mcp_client = MultiServerMCPClient(cfg.mcp)
            mcp_tools_list = await mcp_client.get_tools()
            return mcp_tools_list
        except Exception:
            logger.exception("Failed to connect to MCP.")
            return []
    return []

async def build_graph():
    cfg = load_cfg()
    backend = CompositeBackend(
        default=StateBackend(),
        routes={
            "/workspace/": LocalShellBackend(
                root_dir="./workspace",
                virtual_mode=True
            )
        }
    )
    return create_deep_agent(
        model=cfg.models.primary,
        tools=tools + await mcp_tools(),
        context_schema=Ctx,
        subagents=[research_agent_async, general_agent_async],
        middleware=[
            *([ModelFallbackMiddleware(*cfg.models.fallbacks)] if cfg.models.fallbacks else []),
            CodeInterpreterMiddleware(fs=True, ptc=[getattr(t, "name", None) or t.__name__ for t in tools]),
            ContextEditingMiddleware(edits=[ClearToolUsesEdit(trigger=30_000, keep=3)]),
            tool_errors_as_messages,
            system_prompt,
            bind_user
        ],
        backend=backend,
    )
