from deepagents import AsyncSubAgent
from friday.database.security import auth_headers, SYSTEM
import datetime, os

def async_subagent(name: str, graph_id: str, description: str) -> AsyncSubAgent:
    """Background subagent on our Aegra; its result comes back via the bot's /subagent-done."""
    return AsyncSubAgent(
        name=name, graph_id=graph_id, description=description,
        url=os.getenv("AEGRA_URL", "http://localhost:2026"),
        headers=auth_headers(SYSTEM, datetime.timedelta(days=3650)),
        webhook=os.getenv("SUBAGENT_WEBHOOK", "http://localhost:8100/subagent-done"),
        notify_parent=False,
    )