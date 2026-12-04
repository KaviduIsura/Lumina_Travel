import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Settings:
    """Application settings"""
    
    # OpenAI
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
    MODE = os.getenv("LUMINA_MODE", "openai")
    LOCAL_DEMO = MODE == "demo"
    
    # Model settings
    LLM_MODEL = os.getenv("LUMINA_CHAT_MODEL", "gpt-3.5-turbo")
    CHAT_TIMEOUT_SECONDS = 45
    PROVIDER_TIMEOUT_SECONDS = 15
    EMBEDDING_MODEL = "text-embedding-3-small"
    
    # Chunking settings
    CHUNK_SIZE = 400
    CHUNK_OVERLAP = 50
    
    # Retrieval settings
    RETRIEVER_K = 3
    
    ADMIN_TOKEN = os.getenv("LUMINA_ADMIN_TOKEN")
    CORS_ORIGINS = [
        origin.strip()
        for origin in os.getenv(
            "LUMINA_CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
        ).split(",")
        if origin.strip() and origin.strip() != "*"
    ]
    MAX_UPLOAD_BYTES = 8 * 1024 * 1024
    STORAGE_ROOT = "runtime/demo" if LOCAL_DEMO else "runtime"
    UPLOAD_DIR = os.getenv("LUMINA_UPLOAD_DIR", f"{STORAGE_ROOT}/uploads")
    CHROMA_PERSIST_DIR = os.getenv("LUMINA_CHROMA_DIR", f"{STORAGE_ROOT}/chroma")
    
    def __init__(self):
        if self.MODE not in {"demo", "openai"}:
            raise ValueError("LUMINA_MODE must be demo or openai")
        # Create directories if they don't exist
        os.makedirs(self.UPLOAD_DIR, exist_ok=True)
        os.makedirs(self.CHROMA_PERSIST_DIR, exist_ok=True)
        
        # Validate API key
        if not self.LOCAL_DEMO and not self.OPENAI_API_KEY:
            raise ValueError("OPENAI_API_KEY not found in environment variables")

settings = Settings()