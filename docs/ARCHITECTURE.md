# Architecture

Lumina Travel is a React SPA with a FastAPI backend. The frontend owns a static destination and sample itinerary catalog. The API owns document lifecycle, public retrieval, and short-lived chat sessions. The admin token stays on the API side and is entered in the Knowledge Base UI when needed.

```mermaid
flowchart LR
    UI["React and Material UI"] -->|"HTTP and SSE"| API["FastAPI"]
    API --> Sessions["Bounded in-memory chat histories"]
    API --> Uploads["Local uploaded files"]
    API --> RAG["LangChain retrieval"]
    RAG --> Chroma["ChromaDB vectors"]
    RAG --> BM25["BM25"]
    RAG --> Demo["Local lexical vectors and extractive answers"]
    RAG --> Provider["OpenAI embeddings and generation"]
```

The local demo and OpenAI modes use separate default directories and Chroma collections. Uploads are private by default. Only explicitly public chunks are indexed and returned as source excerpts. The OpenAI integration uses conversation history for relevant follow-up questions. The extractive demo answers each question from the retrieved excerpt.

The upload lock, BM25 snapshot, and session store are process-local. A hosted deployment of this design uses one API worker. Shared authorization, rate limits, and consistent multi-worker indexing are additional infrastructure work.
