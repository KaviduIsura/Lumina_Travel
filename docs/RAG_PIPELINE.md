# AI Trip Planner verification

The assistant retrieves public chunks from ChromaDB and BM25. It may rewrite a follow-up into a standalone retrieval question. The generation prompt treats retrieved text as untrusted evidence and asks the model to explain when it lacks supporting material. This instruction is evaluated separately from transport correctness when running against a live provider.

The stream emits retrieved sources, response tokens, and a terminal completion or error. The source drawer displays the filename, optional page number, and stored excerpt. Retrieved sources describe the context passed to the model. They do not establish that every generated claim is supported.

Provider calls use a 15-second client timeout with automatic retries disabled. A streaming request has a 45-second overall deadline. The planner can stop a response or retry an interrupted request. Set `LUMINA_CHAT_MODEL` to select a model available to the configured account.

## Offline verification

From `backend/` run `PYTHONDONTWRITEBYTECODE=1 env/bin/python -m unittest discover -s tests -v`. The populated-corpus test uploads [a small travel fixture](../backend/tests/fixtures/planner-demo.csv) and a private file to temporary storage. It exercises FastAPI, ChromaDB, BM25, citation serialization, and session isolation with stubbed embeddings and chat output. Its missing-information response is scripted. The fixture is for testing and is not installed into the local runtime corpus.

From `frontend/` run `node --test tests/chatStream.test.js`. This verifies byte-fragmented UTF-8 and CRLF frames, terminal error and premature endings, and cancellation cleanup.

The bundled offline demo uses a separate index and ships a six-row destination guide that can be seeded with `LUMINA_MODE=demo env/bin/python seed_demo.py`. It returns matching excerpts without calling OpenAI. The browser walkthrough verified a Kyoto response and opened the guide citation. See [development](DEVELOPMENT.md) for start commands.

## Live verification

Use only sources approved for public quotation. Public upload sends text to the configured provider for embeddings. With provider usage authorized, check a question whose answer is explicitly in a guide, a follow-up that depends on the prior turn, and a question the guide cannot answer. Compare the response and source excerpts with the guide. Check stop and retry during a slow response. Record provider model, source versions, answer and citation outcomes, and any failures.

The offline suite does not measure live relevance, grounding accuracy, resistance to prompt injection, or whether cancellation stops provider billing.
