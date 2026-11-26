from friday.database.db import get_user, thread_owner, delete_thread_chunks
from friday.database.security import verify_token, SYSTEM
from langgraph_sdk import Auth

auth = Auth()

@auth.authenticate
async def authenticate(headers: dict) -> dict:
    payload = verify_token(headers.get("authorization", "").removeprefix("Bearer "))
    if not payload:
        raise Auth.exceptions.HTTPException(status_code=401, detail="Log in")
    sub = payload["sub"]
    if sub == SYSTEM:
        return {"identity": SYSTEM}
    user = await get_user(int(sub))
    if not user:
        raise Auth.exceptions.HTTPException(status_code=401, detail="Profile no longer exists")
    return {
        "identity": sub,
        "display_name": user.username
    }

def _claims_other_user(ctx: Auth.types.AuthContext, value: dict) -> bool:
    user = (value.get("context") or {}).get("user") or {}
    return "id" in user and str(user["id"]) != ctx.user.identity

@auth.on.crons.create
async def cron_create(ctx: Auth.types.AuthContext, value: dict):
    if ctx.user.identity != SYSTEM:
        assert not _claims_other_user(ctx, value), "context.user must be yourself"   # Aegra → 403

@auth.on.crons.update
async def cron_update(ctx: Auth.types.AuthContext, value: dict):
    if ctx.user.identity != SYSTEM:
        assert not _claims_other_user(ctx, value), "context.user must be yourself"

@auth.on.threads.create_run
async def user_from_server(ctx: Auth.types.AuthContext, value: dict):
    """Ctx.user comes from DB, not from whatever the client sent"""
    if ctx.user.identity == SYSTEM:
        return None
    user = await get_user(int(ctx.user.identity))
    if user is None:
        raise Auth.exceptions.HTTPException(status_code=401, detail="Profile no longer exists")
    return {"context": {"user": user.model_dump(mode="json")}}

@auth.on.threads.delete
async def delete_chunks(ctx: Auth.types.AuthContext, value: dict):
    tid = value.get("thread_id")
    if not tid or value.get("run_id"):
        return None
    tid = str(tid)
    owner = await thread_owner(tid)
    if owner and ctx.user.identity in (owner, SYSTEM):
        await delete_thread_chunks(owner, tid)
    return None
