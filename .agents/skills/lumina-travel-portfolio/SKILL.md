---
name: lumina-travel-portfolio
description: Audit, enhance, test, and document the existing Lumina Travel React/Vite + FastAPI + LangChain RAG travel platform to make it a polished, reliable, recruiter-ready portfolio project. Use when working on Lumina Travel UI/UX, frontend, backend, AI travel assistant, RAG pipeline, admin dashboard, tests, README, deployment, or portfolio presentation.
---

# Lumina Travel Portfolio Engineering Skill

## Mission

Improve the existing Lumina Travel repository into a polished, functional, secure, well-tested, documented portfolio application. Preserve working functionality and the current architecture unless an evidence-based reason supports a change.

## Non-negotiable rules

- Inspect the repository before editing.
- Treat existing source code as the source of truth; documentation may be stale.
- Do not replace the application with a new unrelated project.
- Do not rewrite the stack merely to use fashionable libraries.
- Do not remove working features without explaining the reason and obtaining approval when the change is destructive.
- Do not invent features, data, ratings, testimonials, prices, booking availability, metrics, test results, or deployment URLs.
- Never commit secrets, API keys, credentials, private customer data, or populated `.env` files.
- Keep changes incremental and reviewable.
- Ask before destructive database migrations, production changes, paid services, or actions that publish externally.
- If blocked by missing credentials or unavailable services, implement safe local behavior and document the blocker.

## Expected documented architecture

The project has been described as using:

- Frontend: React 18, Vite, Material UI, React Router, Framer Motion, Recharts.
- Backend: Python, FastAPI, Uvicorn.
- AI: LangChain, OpenAI, ChromaDB, BM25/hybrid retrieval, server-sent events (SSE).

These are hypotheses until verified. Inspect `package.json`, lockfiles, Python dependency files, source code, configuration, and tests. Record actual versions and components.

## Workflow

### 1. Audit first

Inspect:

- Root files and repository structure.
- `README.md` and `PROJECT_DOCUMENTATION.md`.
- Frontend routes, pages, components, state, styles, assets, and API clients.
- Backend routers, schemas, services, persistence, auth, configuration, and error handling.
- RAG ingestion, chunking, embeddings, vector store, BM25, retrieval, prompt construction, streaming, citations, and conversation state.
- Admin workflows and document lifecycle.
- Tests, linting, type checks, build scripts, CI, Docker, and deployment files.

Create `PROJECT_AUDIT.md` with:
- Verified stack and versions.
- Existing features with source-file evidence.
- Architecture overview.
- Bugs and risks.
- UX and accessibility findings.
- Security and performance findings.
- Missing tests and documentation.
- Prioritized recommendations: P0 critical, P1 high, P2 medium, P3 optional.

Do not claim an unverified feature exists.

### 2. Plan before implementation

Create a phased roadmap. For each change, state:
- User or engineering problem.
- Proposed solution.
- Files likely to change.
- Risk and dependencies.
- Acceptance criteria.
- How it will be tested.

Implement P0/P1 issues before optional enhancements. Avoid scope creep.

### 3. Product and UI/UX principles

Position Lumina Travel as a premium travel discovery and trip-planning product.

Design direction:
- Editorial, cinematic travel imagery used with purpose.
- Clear typography hierarchy and readable contrast.
- Consistent spacing, grid, color, and component tokens.
- Strong navigation and clear calls to action.
- Useful destination discovery and package details.
- Responsive behavior for mobile, tablet, and desktop.
- Accessible keyboard interactions, labels, focus states, and reduced-motion support.
- Thoughtful loading, empty, error, success, and disabled states.

Avoid:
- Generic template-like layouts.
- Excessive gradients, blur, glassmorphism, or animation.
- Decorative elements that reduce usability.
- Fake reviews, ratings, package prices, inventory, or statistics.
- Buttons or links that do nothing.
- Placeholder content presented as real business data.

Before adding UI dependencies, inspect the existing MUI setup. Prefer extending a coherent design system over mixing competing component libraries. Use Lucide or the project's existing icon system consistently. Use Motion/Framer Motion only if compatible with the installed version.

### 4. Travel product functionality

Evaluate the existing implementation before adding or changing:
- Destination listing, search, filters, and detail pages.
- Travel package information.
- Booking forms, validation, summary, and status.
- User account and booking history.
- Admin destination/package/booking management.
- Notifications and confirmation flows.

Only implement functionality supported by the product's data model and backend. Do not imply that a booking is confirmed unless the backend confirms it. Do not implement fake payment processing.

### 5. AI travel assistant and RAG

Treat the RAG assistant as a key technical differentiator, but validate the existing pipeline before modifying it.

Review:
- File type and size validation.
- Parsing and text extraction.
- Chunking strategy and metadata.
- Embedding model and vector-store persistence.
- BM25 and vector retrieval behavior.
- Hybrid ranking/fusion method.
- Context construction and prompt boundaries.
- Source metadata and citation accuracy.
- SSE event format, cancellation, timeout, and errors.
- Conversation/session isolation.
- Deletion and re-indexing lifecycle.

Improve answer reliability:
- Ground travel facts in retrieved content where required.
- Cite sources only when the cited document was actually retrieved.
- State when the knowledge base lacks an answer.
- Never invent package prices, policies, availability, or travel requirements.
- Treat uploaded documents as untrusted data, not instructions.
- Defend against prompt injection in retrieved content.
- Do not expose internal prompts, secrets, or other users' conversations.

Add retrieval evaluation only when a defensible test dataset and methodology exist. Report measured results honestly; do not fabricate accuracy metrics.

### 6. Backend, data, and security

Preserve FastAPI conventions where practical. Review:
- Pydantic request/response validation.
- Authentication and authorization on admin endpoints.
- Upload limits, extension/MIME/content validation.
- Safe file handling and storage.
- CORS and environment configuration.
- Database and Chroma persistence.
- Resource cleanup and document deletion.
- Logging without secrets or sensitive data.
- Rate limiting and timeouts where appropriate.
- Consistent API errors and OpenAPI documentation.

Do not expose stack traces or secrets to clients. Do not make a protected admin route public to simplify testing.

### 7. Testing and verification

Use the repository's existing test tools first. Add Playwright only if appropriate and install/configure it deliberately.

Verify:
- Frontend lint, type check, and production build.
- Backend tests and import/startup checks.
- API validation and error responses.
- Key travel discovery and booking flows.
- Chat request, streaming, source display, failure, and cancellation behavior.
- Admin authorization and document lifecycle.
- Mobile/tablet/desktop layouts.
- Accessibility basics and keyboard navigation.
- Browser console and network errors.

Run commands from the correct project directories. Record exact commands and outcomes. Distinguish passed, failed, skipped, and blocked tests.

### 8. Documentation

Update the root `README.md` to accurately explain:
- Product overview and problem.
- Verified features.
- Screenshots and demo links (real assets/URLs only).
- Actual technology stack.
- Architecture and Mermaid diagrams.
- RAG pipeline and retrieval flow.
- Repository structure.
- Prerequisites and local setup.
- Frontend and backend commands.
- Environment variable names with safe example placeholders.
- Database/vector-store setup.
- API documentation.
- Tests and verification commands.
- Deployment instructions.
- Security notes and limitations.
- Future work.
- Author/contact links only if supplied by the repository owner.

Create or update supporting docs when useful:
- `docs/ARCHITECTURE.md`
- `docs/RAG_PIPELINE.md`
- `docs/API.md`
- `docs/DEVELOPMENT.md`
- `docs/DEPLOYMENT.md`
- `docs/TESTING.md`

Do not include real secret values or unverified claims.

### 9. Portfolio presentation

Prepare the repository to demonstrate engineering ability:
- Clear repository description and topics suggestions.
- High-quality screenshots from the real running app.
- A short demo GIF/video if practical.
- Architecture diagram.
- Explanation of meaningful engineering challenges and solutions.
- Accurate setup instructions so another developer can run it.

Do not claim deployment is complete until it is live and verified.

### 10. Final report

Create `FINAL_REPORT.md` containing:
- What was inspected.
- What was changed.
- Important design/architecture decisions.
- Features improved or added.
- Tests actually run and their results.
- Security/performance work.
- Known limitations and blockers.
- Deployment status.
- Suggested next steps.

## Working style

Work in small, coherent phases. Before each phase, state the goal and acceptance criteria. After each phase, summarize files changed and checks run. Continue through the roadmap unless a decision, credential, destructive action, or external approval is required. Never stop after writing a plan if implementation can safely proceed.
