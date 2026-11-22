"""Telegram channel: polls Telegram, and serves a push endpoint for the agent."""
from langchain_core.messages import HumanMessage
from playhouse.pwasyncio import await_

from friday.agent.context import Ctx
from friday.bridge import _as_text, client
from friday.database.security import verify_password, WEB_TOKEN_TTL, mint, hash_password, verify_token, auth_headers
from friday.database.db import create_user, list_users, remove_user, thread_owner, get_user
from aiogram.client.default import DefaultBotProperties
from friday.database.models import UserForm, Location
from friday.channels.telegram.handlers import router
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException, Header
from aiogram.exceptions import TelegramBadRequest
from friday.database.models import LoginForm
from friday.database.db import get_user_row
from sqlalchemy.exc import IntegrityError
from friday.database.models import User
from friday.database.db import init_db
from aiogram.enums import ParseMode
from aiogram import Bot, Dispatcher
from dotenv import load_dotenv
from livekit import api
from uuid import uuid4
import uvicorn
import asyncio
import logging
import hmac
import os


load_dotenv()

bot = Bot(
    token=os.environ["TELEGRAM_TOKEN"],
    default=DefaultBotProperties(parse_mode=ParseMode.MARKDOWN)
)
app = FastAPI()

PUSH_HOST = os.getenv("PUSH_HOST", "127.0.0.1")
PUSH_PORT = int(os.getenv("PUSH_PORT", "8100"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_methods=["*"], allow_headers=["*"],
)

@app.post("/subagent-done")
async def subagent_done(payload: dict, x_friday_hook: str = Header("")) -> dict:
    """Aegra webhook: an async subagent run ended -> hand its result to the parent thread."""
    if not hmac.compare_digest(x_friday_hook, os.environ["LG_WEBHOOK_SECRET"]):
        raise HTTPException(403)
    status = payload.get("status")
    if status not in ("success", "error"):
        return {"ok": True}
    cfg = ((payload.get("kwargs") or {}).get("config") or {}).get("configurable") or {}
    parent = (cfg.get("deepagents_parent") or {}).get("thread_id")
    owner = parent and await thread_owner(parent)
    user = owner and owner.isdigit() and await get_user(int(owner))
    if not user:
        return {"ok": False}
    msgs = (payload.get("values") or {}).get("messages") or []
    result = _as_text(msgs[-1]["content"]) if status == "success" and msgs else f"Failed: {payload.get('error')}"
    headers = auth_headers(user.id)
    channel = (await client.threads.get(parent, headers=headers))["metadata"].get("channel")
    await client.runs.create(
        parent, "friday",
        input={"messages": [HumanMessage(f"[Subagent done {payload['thread_id']}]\n{result}")]},
        context=Ctx(user=user, channel=channel).model_dump(mode="json"),
        multitask_strategy="enqueue", headers=headers,
    )
    return {"ok": True}


@app.get("/setup")
async def setup() -> dict:
    """Public: lets the login page offer 'create the first account' on a fresh install."""
    return {"has_users": bool(await list_users())}

@app.get("/users")
async def users(authorization: str = Header("")) -> list[dict]:
    payload = verify_token(authorization.removeprefix("Bearer "))
    if not payload:
        raise HTTPException(403, "You can only access users list when authorized.")
    return [u.model_dump(mode="json") for u in await list_users()]

@app.post("/users")
async def add_user(form: UserForm, authorization: str = Header("")) -> dict:
    if await list_users() and not verify_token(authorization.removeprefix("Bearer ")):
        raise HTTPException(401, "Log in to add profiles.")
    location = None
    if form.location and form.location.strip():
        try:
            location = (await asyncio.to_thread(Location.resolve, name=form.location)).model_dump()
        except ValueError as e:
            raise HTTPException(400, str(e))
    try:
        password_hash = hash_password(password=form.password)
        user = await create_user(form.username, password_hash, (form.telegram_id or "").strip() or None, location)
    except IntegrityError:
        raise HTTPException(409, "User with that Telegram ID is already in registered.")
    return user.model_dump(mode="json")

@app.delete("/users/{user_id}")
async def delete_user(user_id: int, authorization: str = Header("")) -> dict:
    payload = verify_token(authorization.removeprefix("Bearer "))
    if not payload or payload["sub"] != str(user_id):
        raise HTTPException(403, "You can only delete your own profile.")
    user = await remove_user(user_id)
    return user.model_dump(mode="json")

@app.post("/push")
async def push(payload: dict) -> dict:
    """Deliver a message to a user who isn't currently waiting."""
    chat_id, text = payload.get("chat_id"), payload.get("text")
    if not chat_id or not text:
        raise HTTPException(400, "need chat_id and text")
    try:
        await bot.send_message(int(chat_id), text)
    except TelegramBadRequest:
        await bot.send_message(int(chat_id), text, parse_mode=None)
    return {"ok": True}

@app.post("/login")
async def login(form: LoginForm) -> dict:
    row = await get_user_row(form.username)
    ok = row and verify_password(form.password, row.password_hash)
    if not ok:
        raise HTTPException(401, "Wrong username or password.")
    return {"token": mint(row.id, WEB_TOKEN_TTL), "user": User.from_row(row).model_dump(mode="json")}

@app.get("/voice/token")
async def voice_token(thread_id: str | None = None, authorization: str = Header("")) -> dict:
    payload = verify_token(authorization.removeprefix("Bearer "))
    if not payload:
        raise HTTPException(401, "Log in")
    user_id = int(payload["sub"])
    token = (
        api.AccessToken(os.environ["LIVEKIT_API_KEY"], os.environ["LIVEKIT_API_SECRET"])
        .with_identity(f"user-{user_id}")
        .with_name(str(user_id))
        .with_attributes({"thread_id": thread_id} if thread_id else {})
        .with_grants(api.VideoGrants(room_join=True, room=f"friday-{user_id}-{uuid4().hex[:8]}"))
    )
    return {"url": os.environ["LIVEKIT_URL"], "token": token.to_jwt()}

async def main() -> None:
    await init_db()
    logging.basicConfig(level=logging.INFO)
    dp = Dispatcher()
    dp.include_router(router)
    await bot.delete_webhook()

    server = uvicorn.Server(uvicorn.Config(
        app, host=PUSH_HOST, port=PUSH_PORT, log_level="warning",
    ))
    logging.info("push endpoint on http://%s:%s/push", PUSH_HOST, PUSH_PORT)
    await asyncio.gather(dp.start_polling(bot), server.serve())

if __name__ == "__main__":
    asyncio.run(main())