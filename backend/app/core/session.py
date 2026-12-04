from dataclasses import dataclass, field
from secrets import token_urlsafe
from threading import Lock
from time import monotonic

from langchain_core.chat_history import InMemoryChatMessageHistory

SESSION_TTL = 30 * 60
MAX_SESSIONS = 1000
MAX_MESSAGES = 20


class BoundedHistory(InMemoryChatMessageHistory):
    def add_messages(self, messages):
        super().add_messages(messages)
        del self.messages[:-MAX_MESSAGES]


@dataclass
class Session:
    expires_at: float
    history: BoundedHistory = field(default_factory=BoundedHistory)


_sessions: dict[str, Session] = {}
_lock = Lock()


def create_session() -> str | None:
    with _lock:
        now = monotonic()
        for key in [key for key, session in _sessions.items() if session.expires_at <= now]:
            del _sessions[key]
        if len(_sessions) >= MAX_SESSIONS:
            return None
        key = token_urlsafe(32)
        _sessions[key] = Session(now + SESSION_TTL)
        return key


def get_session_history(session_id: str) -> BoundedHistory:
    with _lock:
        session = _sessions.get(session_id)
        now = monotonic()
        if session is None or session.expires_at <= now:
            _sessions.pop(session_id, None)
            raise KeyError("Unknown or expired session")
        session.expires_at = now + SESSION_TTL
        return session.history


def clear_session(session_id: str) -> bool:
    with _lock:
        session = _sessions.pop(session_id, None)
        return session is not None and session.expires_at > monotonic()
