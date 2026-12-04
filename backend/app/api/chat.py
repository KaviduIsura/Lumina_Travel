import asyncio
import json
import logging
from contextlib import aclosing

from fastapi import APIRouter, HTTPException, Response
from fastapi.responses import StreamingResponse

from app.core.config import settings
from app.core.session import clear_session, create_session, get_session_history
from app.models.schemas import ChatRequest, ChatResponse, SessionClearRequest
from app.services.rag_service import rag_service

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/chat/session", status_code=201)
def new_chat_session(response: Response):
    session_id = create_session()
    if session_id is None:
        raise HTTPException(503, "Chat session capacity reached")
    response.headers["Cache-Control"] = "no-store"
    return {"session_id": session_id}


def require_session(session_id: str):
    try:
        get_session_history(session_id)
    except KeyError:
        raise HTTPException(404, "Chat session expired or unavailable") from None


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest, response: Response):
    require_session(request.session_id)
    response.headers["Cache-Control"] = "no-store"
    try:
        result = rag_service.query(request.message, request.session_id)
        return ChatResponse(session_id=request.session_id, **result)
    except Exception:
        logger.error("Chat generation failed")
        raise HTTPException(502, "Chat service unavailable") from None


@router.post("/chat/stream")
async def chat_stream(request: ChatRequest):
    require_session(request.session_id)

    async def events():
        try:
            async with asyncio.timeout(settings.CHAT_TIMEOUT_SECONDS):
                async with aclosing(rag_service.stream_query(request.message, request.session_id)) as stream:
                    async for event in stream:
                        yield event
        except TimeoutError:
            yield f"data: {json.dumps({'type': 'error', 'data': 'The chat request timed out'})}\n\n"
        except Exception:
            logger.error("Chat stream failed")
            yield 'data: {"type":"error","data":"Chat service unavailable"}\n\n'

    return StreamingResponse(events(), media_type="text/event-stream", headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"})


@router.post("/chat/clear")
def clear_chat_history(request: SessionClearRequest):
    if not clear_session(request.session_id):
        raise HTTPException(404, "Chat session expired or unavailable")
    return {"message": "Chat session cleared"}
