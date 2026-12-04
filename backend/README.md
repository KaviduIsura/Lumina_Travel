# Lumina Travel API

The FastAPI backend provides chat sessions, public document retrieval, and a protected knowledge base.

## Local setup

For a key-free walkthrough, follow [offline demo setup](../docs/DEVELOPMENT.md). The steps below configure the OpenAI mode.

From the repository root:

```bash
cd backend
python3.11 -m venv env
source env/bin/activate
pip install -r requirements.txt
```

Use `.env.example` as a reference. If `.env` already exists, add the missing variables to it. Set `LUMINA_MODE=openai` and `OPENAI_API_KEY` for provider-backed startup and set `LUMINA_ADMIN_TOKEN` to a strong random token, which you can generate locally with `python -c 'import secrets; print(secrets.token_urlsafe(32))'`. Keep both values in the backend environment. The document API stays disabled when the admin token is unset.

Run `python run.py` from `backend/`. The development API listens on `127.0.0.1:8000` and serves interactive API documentation at `/docs`. If the frontend origin changes, set `LUMINA_CORS_ORIGINS` to a comma-separated list of permitted origins. Set `VITE_API_BASE_URL` in the frontend environment when changing the backend address.

## Document and session behavior

- Open `/admin/knowledge-base` and enter the admin token. The page holds it in memory while unlocked. API clients send it as `Authorization: Bearer <token>`.
- `POST /api/upload` accepts one multipart `file` up to 8 MiB. Private uploads stay on disk. Set `public=true` on upload only for content approved for disclosure. Public chunks are sent to the embedding provider and can appear verbatim as source excerpts.
- New runtime uploads and vectors default to `backend/runtime/` when launched from `backend/`. Checked-in examples and the legacy index are separate. Review and upload a demo source with public visibility to populate the assistant. Existing indexes configured explicitly through `LUMINA_CHROMA_DIR` require public metadata on individual chunks before those chunks can be retrieved.
- Create a chat with `POST /api/chat/session`. Pass its returned `session_id` in the JSON body for `POST /api/chat`, `POST /api/chat/stream`, or `POST /api/chat/clear`. The opaque ID grants access to the session, so keep it private. Sessions expire after 30 minutes of inactivity and keep up to 20 messages. Restarting the backend clears in-memory history.
- This configuration uses one backend process for the document lock, retrieval snapshot, and session store. Use HTTPS when sending tokens over a network. Shared state and per-client rate limits need separate implementation for a public multi-worker deployment.

## Verification

From `backend/` run `PYTHONDONTWRITEBYTECODE=1 env/bin/python -m unittest discover -s tests -v`. The regression suite uses temporary folders, stubbed embeddings, and in-process HTTP requests.
