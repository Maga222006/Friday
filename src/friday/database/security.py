from dotenv import load_dotenv
from typing import Optional
import datetime
import bcrypt
import jwt
import os

load_dotenv()
ALGORITHM = "HS256"
WEB_TOKEN_TTL = datetime.timedelta(days=30)
SYSTEM = "friday-system"

def jwt_secret() -> str:
    return os.environ["JWT_SECRET"]

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode(), salt).decode()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))

def mint(sub: int | str, ttl: Optional[datetime.timedelta] = datetime.timedelta(minutes=5)) -> str:
    expire = datetime.datetime.now(datetime.timezone.utc) + (ttl or WEB_TOKEN_TTL)
    to_encode = {"sub": str(sub), "exp": expire, "iat": datetime.datetime.now(datetime.timezone.utc)}
    return jwt.encode(to_encode, jwt_secret(), algorithm=ALGORITHM)

def auth_headers(sub: int | str, ttl: datetime.timedelta = datetime.timedelta(minutes=5)) -> dict:
    """Headers for calling Aegra as `sub` (a user_id or SYSTEM)."""
    return {"Authorization": f"Bearer {mint(sub, ttl)}"}

def verify_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(token, jwt_secret(), algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        print("Token has expired")
        return None
    except jwt.InvalidTokenError:
        print("Invalid token")
        return None

