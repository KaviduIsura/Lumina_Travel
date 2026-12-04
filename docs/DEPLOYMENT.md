# Deployment

The project is verified locally. A hosted environment has not been provisioned.

1. Set `VITE_API_BASE_URL` to the HTTPS API origin and build from `frontend/` with `npm ci` followed by `npm run build`. Serve the resulting `dist/` on a static host. Rewrite client-side routes to `index.html` and serve assets normally.
2. Install `backend/requirements.txt` in a Python 3.11 environment. Use a single Uvicorn worker behind an HTTPS reverse proxy. Start it from `backend/` with `python -m uvicorn app.main:app --host 0.0.0.0 --port 8000` on the private interface or container network.
3. Configure exact `LUMINA_CORS_ORIGINS`, provide `LUMINA_ADMIN_TOKEN` through server-side secret storage, and mount persistent paths for uploads and Chroma. If using OpenAI mode, configure the provider key and model separately.
4. Disable proxy buffering for SSE and set the proxy idle timeout to exceed the app's stream timeout. Enforce body, concurrency, and rate limits at the proxy before exposing the API to traffic.
5. Verify `/health`, direct frontend URLs, authenticated document operations, and real streaming through the proxy. Verify backup and restore before relying on the hosted store.

The current single-process architecture is intended for a portfolio demo. Production operation requires reviewing dependency advisories, abuse limits, operational access, and privacy requirements. Scale-out requires shared chat state and indexing coordination.
