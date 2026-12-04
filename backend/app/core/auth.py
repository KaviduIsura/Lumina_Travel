from secrets import compare_digest

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import settings

bearer = HTTPBearer(auto_error=False)


def require_admin(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
    if not settings.ADMIN_TOKEN:
        raise HTTPException(503, "Document administration is disabled")
    if not credentials or not compare_digest(
        credentials.credentials.encode(), settings.ADMIN_TOKEN.encode()
    ):
        raise HTTPException(401, "Admin access required", headers={"WWW-Authenticate": "Bearer"})
