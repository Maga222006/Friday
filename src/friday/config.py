from langchain_core.language_models import BaseChatModel
from langchain.chat_models import init_chat_model
from pydantic import BaseModel, BeforeValidator
from typing import Annotated
from dotenv import load_dotenv
from pathlib import Path
import yaml
import os

load_dotenv()

CONFIG_PATH = Path(__file__).resolve().parents[2]/"config.yaml"

# "provider:model" stays a string; {model, base_url, api_key, ...} becomes a chat model
# (kwargs for init_chat_model). The agent and ModelFallbackMiddleware accept both.
Model = Annotated[str | BaseChatModel, BeforeValidator(lambda v: init_chat_model(**v) if isinstance(v, dict) else v)]

class Speech(BaseModel):
    base_url: str
    model: str
    voice: str | None = None
    api_key: str = "none"

class Voice(BaseModel):
    room_user: int | None = None
    wake_word: str = "friday"
    stt: str | Speech = "deepgram/nova-3:multi"
    tts: str | Speech = "cartesia/sonic-3"

class Models(BaseModel):
    primary: Model
    fallbacks: list[Model] = []
    researcher: Model

class Config(BaseModel):
    models: Models
    mcp: dict[str, dict] = {}
    voice: Voice = Voice()

# ${VAR} placeholders are filled from the environment (.env), so secrets stay out of the file
def load_cfg() -> Config:
    return Config.model_validate(yaml.safe_load(os.path.expandvars(CONFIG_PATH.read_text())))

cfg = load_cfg()
