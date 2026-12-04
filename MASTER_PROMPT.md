# Lumina Travel — Portfolio Enhancement Master Prompt

You are working in my existing repository:

https://github.com/KaviduIsura/Lumina_Travel

Your goal is to transform the existing Lumina Travel application into a polished, reliable, secure, deployable, recruiter-ready portfolio project.

## Required skill

Use the project skill:

`lumina-travel-portfolio`

Its expected location is:

`.agents/skills/lumina-travel-portfolio/SKILL.md`

Read and follow that skill before making changes. Also read the repository's `AGENTS.md` if it exists.

## Important constraints

1. Work in the existing repository; do not generate an unrelated replacement.
2. Audit before editing.
3. Verify the actual stack and features from source code. Existing documentation may be outdated.
4. Preserve working functionality and existing architecture unless a measured, explained reason supports changing it.
5. Do not add dependencies without checking compatibility and explaining the benefit.
6. Never fabricate product data, prices, reviews, availability, metrics, tests, screenshots, or deployment links.
7. Never expose or commit secrets.
8. Ask before destructive migrations, deleting user data, paid services, production changes, or publishing externally.
9. Do not stop at planning; proceed through safe implementation phases.

## Product vision

Lumina Travel should feel like a premium travel discovery and intelligent trip-planning platform.

The key portfolio strengths should be:
- Distinctive, high-quality responsive UI/UX.
- Solid React frontend engineering.
- Maintainable FastAPI backend.
- A genuinely working, well-explained RAG travel assistant if confirmed in the codebase.
- Useful admin and document-management workflows if present.
- Automated testing and reliable documentation.
- A reproducible local setup and verified deployment instructions.

## Phase 1 — Repository audit

Inspect the complete repository, including:
- Root files and project documentation.
- Frontend routes, pages, components, styles, assets, state, and API integration.
- Backend routers, schemas, services, persistence, authentication, and configuration.
- AI/RAG ingestion, retrieval, ChromaDB, BM25, streaming/SSE, citations, and conversation handling.
- Admin workflows.
- Dependencies, scripts, tests, CI, Docker, and deployment configuration.

Verify the documented stack; do not assume it is current.

Create `PROJECT_AUDIT.md` with:
- Verified technology stack and versions.
- Existing implemented features and evidence.
- Architecture overview.
- UX/accessibility issues.
- Bugs and technical debt.
- Security and performance risks.
- Test and documentation gaps.
- Prioritized recommendations (P0–P3).

Then create a phased implementation roadmap with acceptance criteria. Do not make large code changes until the audit is complete.

## Phase 2 — UI/UX redesign

Make visual quality a major priority while retaining the product's identity.

Design direction:
- Premium editorial travel aesthetic.
- Strong destination photography.
- Refined typography and visual hierarchy.
- Consistent spacing, colors, and component styles.
- Clear navigation and calls to action.
- Elegant destination and package discovery.
- Responsive mobile, tablet, and desktop layouts.
- Subtle purposeful motion.
- Accessible contrast, keyboard navigation, focus states, and reduced motion.

Review the current MUI implementation before deciding whether to extend it or introduce another component system. Avoid mixing multiple UI systems without a clear reason.

Audit and improve the existing pages, such as:
- Landing page and navigation.
- Destination discovery and details.
- Travel packages.
- Booking journey.
- AI assistant.
- Admin dashboard.

Every interactive control must work. Add loading, empty, error, success, and disabled states. Do not use fake statistics or testimonials.

## Phase 3 — Travel product workflows

Inspect the current data model and implement only relevant missing functionality:
- Destination search, filtering, and sorting.
- Destination detail information.
- Package details and inclusions.
- Booking form validation and summary.
- Booking status and history, where supported.
- Admin management of supported entities.

A booking must not be described as confirmed unless the backend confirms it. Do not build fake payment functionality.

## Phase 4 — AI/RAG enhancement

If the existing RAG assistant is implemented, audit and improve it rather than replacing it automatically.

Review:
- Upload validation and parsing.
- Chunking and metadata.
- Embeddings and vector persistence.
- BM25/vector hybrid retrieval and ranking.
- Context construction.
- Source attribution.
- SSE streaming, errors, cancellation, and timeouts.
- Session isolation and conversation history.
- Document deletion and re-indexing.

Improve the chatbot UX with:
- Clear welcome state and suggested questions.
- Streaming response display.
- Source citations that open or identify actual retrieved sources.
- Copy/retry actions.
- Conversation history where supported.
- Helpful empty and error states.
- Responsive layout.

Ground answers in available travel knowledge. The assistant must admit when information is unavailable. Never invent prices, availability, policies, or travel facts. Treat uploaded documents as untrusted data and defend against prompt injection. Do not expose secrets or other users' data.

If useful, add a small, reproducible RAG evaluation dataset and evaluation procedure. Only report results that were actually measured.

## Phase 5 — Backend, security, and performance

Review FastAPI routes, validation, database access, authentication, authorization, logging, CORS, file handling, error responses, and configuration.

Protect admin endpoints. Validate uploads by size, extension, MIME/content where possible. Avoid leaking stack traces or secrets. Check ChromaDB persistence and document lifecycle.

Optimize frontend assets, rendering, and bundle size where useful. Avoid speculative optimization without evidence.

## Phase 6 — Testing

Use existing test infrastructure first. Add Playwright only if suitable.

Run and report:
- Frontend lint, type checks, and production build.
- Backend tests and startup/import checks.
- API validation and error tests.
- Main destination and booking workflows.
- Chatbot request, streaming, citations, failure, and cancellation.
- Admin authorization and document lifecycle.
- Responsive browser checks.
- Accessibility and keyboard checks.

Record exact commands and outcomes. Never claim tests passed if they were not run.

## Phase 7 — README and documentation

Rewrite the root `README.md` for recruiters and developers. Include:
1. Project name and concise tagline.
2. Product overview and problem statement.
3. Verified features.
4. Real screenshots/demo links.
5. Verified tech stack.
6. Architecture overview and Mermaid diagram.
7. RAG pipeline explanation, if implemented.
8. Folder structure.
9. Prerequisites.
10. Frontend setup and run commands.
11. Backend setup and run commands.
12. Environment variable names with safe placeholder examples.
13. Database and vector-store setup.
14. API documentation.
15. Testing commands.
16. Deployment instructions.
17. Security notes and limitations.
18. Future improvements.
19. Author details only when already provided.

Also create or update relevant files:
- `docs/ARCHITECTURE.md`
- `docs/RAG_PIPELINE.md`
- `docs/API.md`
- `docs/DEVELOPMENT.md`
- `docs/DEPLOYMENT.md`
- `docs/TESTING.md`

Keep documentation synchronized with the actual code. Never add secret values.

## Phase 8 — GitHub and portfolio presentation

Prepare:
- Repository description and topic suggestions.
- A screenshot gallery captured from the real application.
- A short demo GIF/video if practical.
- Architecture diagram.
- A concise portfolio project description.
- A truthful explanation of technical challenges and solutions.

Do not publish, push, deploy, or change remote repository settings without my approval.

## Phase 9 — Final review

Create `FINAL_REPORT.md` with:
- Audit summary.
- Implemented changes.
- Files changed.
- UI and architecture improvements.
- AI/RAG improvements.
- Security and performance changes.
- Exact tests run and results.
- Known limitations.
- Deployment status.
- Recommended next steps.

## Execution instructions

Start by reading `SKILL.md` and `AGENTS.md`, then audit the repository. Show me the audit and roadmap before major implementation. After that, work through the phases in small reviewable changes. Ask only when a genuine decision, credential, destructive operation, or external approval is needed. Otherwise continue.

The final result must be a real, functioning, well-tested, documented application—not just a mockup or attractive landing page.
