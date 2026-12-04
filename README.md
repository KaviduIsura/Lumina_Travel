# Lumina Travel

Discover destinations and plan independent trips with a source-backed travel assistant.

Lumina Travel combines a searchable destination catalog, sample itineraries, a streaming AI Trip Planner, and a protected document-management workspace.

## Run locally

Start with the [offline demo walkthrough](docs/DEVELOPMENT.md). It seeds the bundled destination guide and runs the source-backed planner without an API key.

For OpenAI-powered answers, use the [backend setup guide](backend/README.md) to configure the API key and model, then index documents approved for public quotation.

Start the frontend with `npm ci` and `npm run dev` from `frontend/`. Open Vite's printed address. The default API is `http://127.0.0.1:8000`, with an override through `VITE_API_BASE_URL`. Open `/admin/knowledge-base` and enter the server's `LUMINA_ADMIN_TOKEN` to manage documents.

## Application routes

| Route | Workflow |
| --- | --- |
| `/` | Destination search, filters, experience shortcuts, trip ideas, and travel journal |
| `/destinations/:slug` | Destination details and related trip ideas |
| `/trip-ideas/:slug` | Sample itinerary and links to destination details or the planner |
| `/planner` | Suggested questions, streaming chat, conversation reset, and source excerpts |
| `/admin` | Admin overview |
| `/admin/knowledge-base` | Token-protected document upload, listing, and deletion |

The frontend uses React, Vite, Material UI, and React Router. The backend uses FastAPI, LangChain, ChromaDB, BM25, and OpenAI. Sample itineraries support independent planning. The application has no live booking, payment, or subscription service.

```mermaid
flowchart LR
    Browser["React browser application"] -->|HTTP and SSE| API["FastAPI"]
    API --> Sessions["In-memory chat sessions"]
    API --> Storage["Local document storage"]
    API --> Retrieval["LangChain hybrid retrieval"]
    Retrieval --> Chroma["ChromaDB vectors"]
    Retrieval --> BM25["BM25 keyword index"]
    Retrieval --> Provider["OpenAI generation and embeddings"]
    Retrieval --> Demo["Offline extractive demo"]
```

## Verification

Run `npm run lint`, `npm test`, and `npm run build` in `frontend/`. Run `PYTHONDONTWRITEBYTECODE=1 env/bin/python -m unittest discover -s tests -v` in `backend/`. Tests use temporary stores. Provider-path tests stub external calls and the offline demo exercises the real local retriever.

A static host must rewrite client-side routes to `index.html`. Use HTTPS for the API and configure the frontend API address and exact frontend CORS origins before a hosted release.

See the [redesign report](FINAL_REPORT.md) for verified behavior and remaining limits. The [root SKILL.md](SKILL.md) is a readable copy of the repository skill installed under `.agents/skills/`.

[Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [RAG pipeline](docs/RAG_PIPELINE.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Portfolio notes](docs/PORTFOLIO.md)
