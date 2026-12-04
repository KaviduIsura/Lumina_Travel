# Lumina Travel project audit

This is the historical baseline audit. See [FINAL_REPORT.md](FINAL_REPORT.md) for the implemented changes and current verification results.

Phase 1 review for the existing local checkout. The audit used the supplied portfolio skill and inspected the tracked source and local dependency environments. Existing edits to the project documentation and backend requirements were treated as part of the working tree baseline. No repository-level AGENTS.md was present.

## Verified stack

| Area | Local version and implementation |
| --- | --- |
| Frontend | Node 20.19.2, npm 10.8.2, React and React DOM 19.2.4, Vite 7.3.1, React Router 7.13.1, JavaScript/JSX |
| UI | MUI and MUI Icons 7.3.9, Emotion 11.14.x, Framer Motion 12.35.2, React Markdown 10.1.0, Remark GFM 4.0.1, Recharts 3.8.0 installed |
| Backend | Python 3.11.9, FastAPI 0.115.0, Uvicorn 0.30.1, Pydantic 2.12.5, httpx 0.27.2 |
| Retrieval | LangChain 0.3.7, LangChain Core 0.3.18, LangChain OpenAI 0.2.2, OpenAI SDK 1.40.6, LangChain Chroma 0.1.4, ChromaDB 0.5.23, rank-bm25 0.2.2 |
| Configured models | `gpt-3.5-turbo` for generation and `text-embedding-3-small` for embeddings. Live model access remains unverified. |

Versions reflect the installed environments. Frontend ranges are declared in `frontend/package.json` and resolved in `frontend/package-lock.json`. Backend requirements leave Chroma unpinned. The installed BM25 dependency is absent from `backend/requirements.txt`, as is the JSON loader's jq dependency.

## Architecture and existing features

- **Public travel discovery.** [App.jsx](frontend/src/App.jsx) serves the public landing page and two admin routes. [Home.jsx](frontend/src/components/public/Home.jsx) composes the editorial sections. Destination and tour cards use static content. Travel catalog APIs, booking persistence, customer accounts, and payment routes are absent from the application source.
- **Admin workspace.** [Dashboard.jsx](frontend/src/components/admin/Dashboard.jsx) renders hardcoded counts and tables, with chart blocks commented out. [KnowledgeBase.jsx](frontend/src/components/admin/KnowledgeBase.jsx) calls the document API to list, upload, and delete documents. It iterates over selected files and submits each as a single multipart `file`.
- **API and persistence.** [main.py](backend/app/main.py) mounts chat and document routers under `/api` and serves a health endpoint and OpenAPI. [upload.py](backend/app/api/upload.py) writes uploads to disk. [document_processor.py](backend/app/services/document_processor.py) has parsers for PDF, CSV, JSON, HTML and DOCX and creates 400-character chunks with 50-character overlap. The checked-in Chroma database and demo uploads are separate from the source application code but reside under its default runtime paths.
- **Assistant.** [rag_service.py](backend/app/services/rag_service.py) builds a history-aware retrieval chain over persistent Chroma vectors. A populated store adds BM25 with ensemble weights of 0.3 for keyword and 0.7 for vector retrieval, each configured for up to three results. Upload and deletion rebuild the retriever. The API supports a single response and SSE with source, token and completion events. [ChatWidget.jsx](frontend/src/components/public/chat/ChatWidget.jsx) consumes the stream, and [ChatInterface.jsx](frontend/src/components/public/chat/ChatInterface.jsx) renders Markdown and source excerpts. [session.py](backend/app/core/session.py) stores conversations in process memory.
- **Deployment.** [run.py](backend/run.py) is a loopback development launcher with reload. The frontend builds as a static SPA. The repository has no tracked Dockerfile, deployment workflow, CI configuration, or root README.

```mermaid
flowchart LR
    Browser["React landing page and admin"] -->|"HTTP and SSE"| API["FastAPI"]
    API -->|"Uploads"| Files["Disk and document loaders"]
    Files -->|"Text chunks"| RAG["LangChain retrieval and generation"]
    API -->|"Chat"| RAG
    RAG --> Chroma["Persistent Chroma vectors"]
    RAG --> BM25["In-memory BM25"]
    RAG --> History["In-memory conversation history"]
    RAG --> OpenAI["OpenAI embeddings and generation"]
```

## Prioritized findings

| Priority | Finding and source evidence |
| --- | --- |
| P0 | Document listing, upload and deletion lack API authorization in `backend/app/api/upload.py`. Upload uses the client-supplied filename for filesystem writes and saves before validation. Size, file content, overwrite policy and cleanup on failure are unhandled. The admin routes also lack access controls. |
| P0 | The public chat API returns original excerpts from the shared knowledge base, trusts client-supplied session IDs, and exposes a shared default session. The widget generates timestamp-based IDs. Treat only explicitly public material as eligible for public retrieval and bind session access to ownership. |
| P1 | SSE parsing splits each network read independently and ignores partial JSON. The UI re-enables input as soon as response headers arrive, has no cancellation, and lacks a reliable UI state for an incomplete stream. Server streaming has no structured error event once headers are sent. |
| P1 | API calls are scattered across components with a loopback URL. Unused helpers in `services/api.js` use an incompatible query route, field names and multipart shape. The delete route catches and changes its own 404 into a 500. Name collisions and failed indexing can leave disk and index state inconsistent. |
| P1 | CORS is wildcarded, exception strings are returned to clients, and message and session lengths are unbounded. The synchronous chat and document operations run inside async routes. Session history has no expiry or size limit. |
| P1 | Retrieved text is interpolated into the system prompt with weak boundaries. Source responses include raw paths and excerpts. There is no grounding evaluation, source visibility check, or reproducible test for citation behavior. |
| P1 | Public navigation links are hidden below the desktop breakpoint without an equivalent accessible mobile menu. The hero search, destination and tour actions, and several forms lack handlers. Footer placeholders use empty anchors. Icon labels and focus handling need review. The chat panel width can overrun a narrow viewport. App-wide reduced-motion behavior needs verification and implementation. These are source findings pending browser checks. |
| P1 | Dashboard metrics are fabricated fixture values, and public cards show sample prices, ratings and testimonials without verified provenance. Documentation implies booking and robust SSE buffering. Remove unsupported claims and verify the source and permissions for demo assets. |
| P1 | Fresh setup is not reproducible from the backend manifest alone. Chroma and uploads share tracked paths, and settings require a key during import. Split demo fixtures from mutable runtime data and document deterministic setup, data retention and provider configuration. |
| P2 | The production entry script is 894.69 kB minified and 279.84 kB gzip. Evaluate lazy loading for admin and chat, then measure again. Public sections rely on external images and parallax, with viewport behavior and performance unmeasured. |
| P2 | Resolve the 21 baseline lint errors, including JSX member import handling for Framer Motion and genuinely unused values. No automated test suites or frontend type-check command were found. Browser, keyboard and API lifecycle coverage are needed. |
| P3 | Capture screenshots and a short demo after verification. Consider a reproducible small retrieval evaluation against a published demo corpus and report measured results only. |

## Baseline verification

| Check | Result |
| --- | --- |
| `cd frontend && npm ls --depth=0` | Passed. Installed direct dependency versions enumerated. |
| `cd frontend && npm run lint` | Failed with 21 unused-variable errors and zero warnings. |
| `cd frontend && npm run build -- --outDir "$(mktemp -d)/dist"` | Passed. Vite warned about the external output directory and the entry chunk exceeding 500 kB. Build output was written to a temporary directory. |
| `cd backend && env/bin/python -m pip check` | Passed for the installed environment. It does not verify whether the manifest can reproduce that environment. |
| Python 3.11.9 `ast.parse` over `backend/app/**/*.py` and `backend/run.py` | Passed for 14 files. |
| Backend `from app.main import app`, followed by FastAPI `TestClient` calls to `GET /health`, `GET /openapi.json`, and `POST /api/chat` with an empty JSON object | Passed with 200, 200 and 422 respectively. The run used a temporary copy of the datastore and a dummy key. Startup emitted a Requests dependency warning and Chroma telemetry callback warnings. |
| Browser, keyboard, live assistant and document lifecycle | Pending. No provider-backed request or mutation against project data was performed. No frontend type-check script or existing automated test suite was available. |

## Phased implementation roadmap

| Phase | Proposed work and likely files | Dependencies and risk | Acceptance and verification |
| --- | --- | --- | --- |
| 1. Audit | Review this audit and confirm portfolio scope. | Local checkout includes existing changes. | Review the findings and approve the implementation boundary. |
| 2. Protect API and data (P0/P1) | Add admin authorization, bounded uploads, safe filenames and lifecycle handling, public document visibility, owned sessions, sanitized errors and environment-based configuration. Paths include `backend/app/api/`, `core/`, `services/`, and the admin and API client code. | Establish authorization and credential handling before hosted exposure. Preserve existing data while validating a copy. | Authorization and session ownership API tests, validation status checks, upload/list/delete checks on temporary data and retry checks for failures. |
| 3. Responsive design and travel discovery (P1) | Extend the existing MUI themes. Build working mobile navigation, accessible destination search/filter/detail interactions, and supported tour details. Update `frontend/src/components/public/` and `theme/`. Remove placeholder actions and unverified claims. Replace mock admin metrics with supported document data or useful workflow status. | Verify catalog provenance and content ownership. Booking submission and history require a supported backend model and product scope decision. | Keyboard-only walkthrough, mobile/tablet/desktop checks, real search results and empty states, navigable destination and tour content, and evidence for public claims. |
| 4. RAG and transport (P1) | Consolidate `services/api.js`, fix SSE framing and cancellation, bound timeouts and history, improve source metadata and document prompt boundaries. Update the chat components and backend chat/retrieval modules. | Provider checks require an authorized provider environment. Local deterministic fixtures cover transport and retrieval behavior. | Fragmented UTF-8/event tests, stream completion and errors, cancel/retry, citation-to-source checks and honest insufficient-context responses. |
| 5. Reliability and performance (P1/P2) | Declare reproducible backend requirements, add focused regression tests and CI, fix lint and investigate route-level splitting and image performance. Update manifests, ESLint config, route imports and test files as required. | Establish before/after measurements and protect the existing development workflow. | Fresh install, lint, production build, startup and smoke checks, automated main workflows, and recorded browser accessibility and bundle results. |
| 6. Documentation and portfolio (P2/P3) | Write root README, architecture, RAG, API, development, deployment and testing docs. Capture real screenshots and prepare repository description, topics and a demo if practical. | Depends on verified workflows and a reproducible demo setup. Publishing requires approval. | A developer can follow the documentation, every claim maps to code or measured results, and screenshots reflect the working application. |
| 7. Final review | Record implemented changes, verification, known limitations and deployment status in `FINAL_REPORT.md`. | Depends on completion of approved phases. | Review the diff, rerun relevant checks, and document each result and outstanding limitation. |
