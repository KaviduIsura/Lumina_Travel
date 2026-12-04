from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class SessionClearRequest(BaseModel):
    session_id: str = Field(..., min_length=43, max_length=43, pattern=r"^[A-Za-z0-9_-]+$")


class ChatRequest(SessionClearRequest):
    message: str = Field(..., min_length=1, max_length=4000, pattern=r"\S", description="User message")

class ChatResponse(BaseModel):
    """Chat response schema"""
    answer: str = Field(..., description="AI response")
    session_id: str = Field(..., description="Session ID")
    sources: Optional[List[Dict[str, Any]]] = Field(default=None, description="Source documents used")
    
class UploadResponse(BaseModel):
    """Upload response schema"""
    message: str
    filename: str
    chunks: int
    public: bool
