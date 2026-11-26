from semantic_chunkers.splitters.regex import RegexSplitter
from semantic_router.encoders import DenseEncoder
from semantic_chunkers import StatisticalChunker
from langchain.agents import AgentState
from langgraph.config import get_config
from langgraph.runtime import Runtime
from friday.agent.context import Ctx
from typing import Any
import datetime
import logging

class LCEncoder(DenseEncoder):
    name: str = "friday-embedding"
    lc: Any
    def __call__(self, docs):
        return self.lc.embed_documents(docs)

    def acall(self, docs):
        return self.lc.aembed_documents(docs)

def make_chunker(embeddings)-> StatisticalChunker:
    return StatisticalChunker(
        encoder=LCEncoder(lc=embeddings), splitter=RegexSplitter(regex_pattern=r"\n"),
        min_split_tokens=20, max_split_tokens=220, window_size=2
    )

def lines(messages) -> list[str]:
    return [f"{'User' if m.type == 'human' else 'Friday'}: {' '.join(m.text.split())[:600]}" for m in messages]

async def chunk_threads(state: AgentState, runtime: Runtime[Ctx]):
    store, uid = runtime.store, str(runtime.context.user.id)
    embeddings = getattr(store, "embeddings", None)
    if embeddings is None:
        return None
    tid = get_config()["configurable"]["thread_id"]
    try:
        msgs = [m for m in state["messages"] if m.type in ("human", "ai") and m.text.strip()]
        mark = await store.aget((uid, "chunk_state"), tid)
        start = mark.value["sealed"] if mark else 0
        tail = msgs[start:]
        if sum(len(m.text.strip()) for m in tail) < 150:
            return None
        chunks = (await make_chunker(embeddings).acall(docs=["\n".join(lines(tail))]))[0]
        last = start
        for c in chunks:
            await store.aput((uid, "chunks"),
                             f"{tid}:{start}",
                             {
                                 "text": " ".join(c.splits),
                                 "thread_id": tid,
                                 "channel": runtime.context.channel,
                                 "date": datetime.date.today().isoformat(),
                             },
                             index=["text"]
                             )
            last, start = start, start + len(c.splits)
        await store.aput((uid, "chunk_state"), tid, {"sealed": last}, index=False)
    except Exception:
        logging.getLogger(__name__).exception("chunking failed")