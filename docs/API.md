# API

The development API listens on `http://127.0.0.1:8000`. Once it is running, interactive OpenAPI is available at `/docs`.

| Method and path | Purpose |
| --- | --- |
| `GET /` | Service and retrieval-mode information |
| `GET /health` | Liveness |
| `POST /api/chat/session` | Issue an opaque session ID |
| `POST /api/chat` | Return an answer and source excerpts |
| `POST /api/chat/stream` | Stream token, source, completion, and error events |
| `POST /api/chat/clear` | Invalidate a session ID |
| `GET /api/documents` | List stored documents |
| `POST /api/upload?public=false` | Upload one multipart field named `file` |
| `DELETE /api/documents/{filename}` | Remove a document and its retrievable chunks |

Chat accepts a JSON object with `message` and `session_id`. The clear endpoint accepts `session_id`. Keep that value private because it grants access to the session. Streaming errors after the response starts arrive as an SSE error event. A successful stream ends with a `done` event.

Document endpoints require `Authorization: Bearer <admin-token>`. Uploads accept PDF, CSV, JSON, HTML, and DOCX files up to 8 MiB. The server rejects unsupported formats, invalid content, and duplicate names. Uploaded text and source excerpts can be disclosed to public visitors after an administrator explicitly uploads with `public=true`. OpenAI mode also sends that public text to the embedding provider.
