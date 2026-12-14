"""Main Friday graph. Must expose a module-level `graph` object."""
from langchain.agents.middleware import ModelFallbackMiddleware, ContextEditingMiddleware, ClearToolUsesEdit
from friday.agent.middleware import system_prompt, tool_errors_as_messages, after_run, save_uploads
from friday.agent.subagents.research import research_agent_async
from langchain_mcp_adapters.client import MultiServerMCPClient
from friday.agent.subagents.general import general_agent_async
from langchain_quickjs import CodeInterpreterMiddleware
from friday.agent.backend import build_backend
from friday.agent.prompts import SYSTEM_PROMPT
from deepagents import create_deep_agent
from friday.agent.context import Ctx
from friday.agent.tools import tools
from friday.config import load_cfg
from dotenv import load_dotenv
import asyncio
import logging

load_dotenv()
logger = logging.getLogger(__name__)

async def mcp_tools():
    cfg = load_cfg()
    tools_mcp = []
    if cfg.mcp:
        results = await asyncio.gather(
            *[asyncio.wait_for(MultiServerMCPClient({name: conn}).get_tools(), 3)
            for name, conn in cfg.mcp.items()],
            return_exceptions = True
        )
        for name, result in zip(cfg.mcp, results):
            if isinstance(result, Exception):
                logger.warning("MCP %s unreachable: %r", name, result)
                continue
            tools_mcp += result
    return tools_mcp

async def build_graph():
    cfg = load_cfg()
    return create_deep_agent(
        model=cfg.models.primary,
        tools=tools + await mcp_tools(),
        context_schema=Ctx,
        system_prompt=SYSTEM_PROMPT,
        subagents=[research_agent_async, general_agent_async],
        middleware=[
            *([ModelFallbackMiddleware(*cfg.models.fallbacks)] if cfg.models.fallbacks else []),
            CodeInterpreterMiddleware(fs=True, ptc=[getattr(t, "name", None) or t.__name__ for t in tools]),
            ContextEditingMiddleware(edits=[ClearToolUsesEdit(trigger=30_000, keep=3)]),
            save_uploads,
            tool_errors_as_messages,
            system_prompt,
            after_run
        ],
        backend=build_backend(),
        skills=["/skills/"],
    )
