# Portfolio presentation

**Repository description:** A travel discovery SPA with sample itineraries, a streaming source-backed planner, and a protected knowledge base.

**Suggested repository topics:** `react`, `fastapi`, `rag`, `chromadb`, `server-sent-events`, `travel`.

**Portfolio summary:** Built Lumina Travel as a responsive travel discovery and independent trip-planning project. The catalog connects destination photography, travel styles, and sample itineraries. The assistant streams answers and exposes the exact retrieved excerpts. A protected admin workspace controls what can enter the public knowledge base. The offline demo makes the retrieval workflow reproducible without provider credentials.

**Engineering decisions to discuss**

- The SSE reader buffers fragmented frames and preserves multibyte characters across network chunks. The UI distinguishes completion, partial failure, and a stopped response.
- Private uploads stay out of the public index. The service applies public visibility in the vector and lexical retrievers and retains filename-only source metadata.
- The offline demo uses local lexical vectors and returns guide excerpts, while OpenAI mode uses a separate vector collection and a generation chain.
- The planner and admin routes are loaded on demand to keep their code out of the homepage entry bundle.
