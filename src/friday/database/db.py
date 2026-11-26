from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from langgraph.store.postgres import AsyncPostgresStore
from sqlmodel.ext.asyncio.session import AsyncSession
from friday.database.models import User, Users
from sqlmodel import SQLModel, select
from dotenv import load_dotenv
import psycopg
import os


load_dotenv()

AEGRA_DB = "postgresql://{POSTGRES_USER}:{POSTGRES_PASSWORD}@{POSTGRES_HOST}:{POSTGRES_PORT}/{POSTGRES_DB}".format(**os.environ)
engine = create_async_engine(os.environ["APP_DATABASE_URL"], echo=False)
async_session = async_sessionmaker(
    engine,
    class_= AsyncSession,
    expire_on_commit=False
)

async def init_db() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)

async def get_user_row(username: str) -> User | None:
    async with async_session() as session:
        return (await session.exec(select(Users).where(Users.username == username))).first()

async def get_user(user_id: int) -> User | None:
    async with async_session() as session:
        row = await session.get(Users, user_id)
        return User.from_row(row) if row else None

async def remove_user(user_id: int) -> User | None:
    async with async_session() as session:
        row = await session.get(Users, user_id)
        if not row:
            return None
        await session.delete(row)
        await session.commit()
    async with AsyncPostgresStore.from_conn_string(AEGRA_DB) as store:
        while items := await store.asearch((str(user_id),), limit=100):
            for item in items:
                await store.adelete(item.namespace, item.key)
    return User.from_row(row)

async def delete_thread_chunks(user_id: str, thread_id: str) -> None:
    async with AsyncPostgresStore.from_conn_string(AEGRA_DB) as store:
        while items := await store.asearch((str(user_id), "chunks"), filter={"thread_id": thread_id}, limit=1000):
            for item in items:
                await store.adelete(item.namespace, item.key)
        await store.adelete((str(user_id), "chunk_state"), thread_id)

async def thread_owner(thread_id: str) -> str | None:
    """Owner of an Aegra thread, read from Aegra's own table (SYSTEM can't open users' threads)."""
    async with await psycopg.AsyncConnection.connect(AEGRA_DB) as conn:
        row = await (await conn.execute("SELECT user_id FROM thread WHERE thread_id = %s", (thread_id,))).fetchone()
        return row[0] if row else None

async def list_users() -> list[User]:
    async with async_session() as session:
        rows = (await session.exec(select(Users))).all()
        return [User.from_row(r) for r in rows]

async def resolve_telegram(telegram_id: str) -> User | None:
    async with async_session() as session:
        row = (await session.exec(
            select(Users).where(Users.telegram_id == telegram_id)
        )).first()
        return User.from_row(row) if row else None

async def create_user(username: str, password_hash: str, telegram_id: str | None = None, location: dict | None = None) -> User:
    async with async_session() as session:
        row = Users(telegram_id=telegram_id, username=username, location=location, password_hash=password_hash)
        session.add(row)
        await session.commit()
        await session.refresh(row)
        return User.from_row(row)
