# Development

Use Python 3.11 and Node.js 22. The project also builds on the tested Node.js 20.19.2 environment. Install the frontend with `npm ci` and create a Python virtual environment for `backend/requirements.txt`.

## Offline walkthrough

In the backend terminal:

```sh
cd backend
python3.11 -m venv env
env/bin/python -m pip install -r requirements.txt
LUMINA_MODE=demo env/bin/python seed_demo.py
LUMINA_MODE=demo env/bin/python run.py
```

Set `LUMINA_ADMIN_TOKEN` in the backend environment to use document administration. The demo stores uploads and vectors in `backend/runtime/demo/` by default. The seeder is idempotent. In another terminal run `npm ci` and `npm run dev` from `frontend/`. Open the printed frontend URL, search for Kyoto, view its destination page, then ask the planner “How should I plan temple visits in Kyoto?” Open the retrieved source to see the exact excerpt.

For OpenAI mode configure `OPENAI_API_KEY` and, optionally, `LUMINA_CHAT_MODEL` in the backend environment. Run the API with the default mode and upload only documents approved for public quotation and provider processing. Use separate upload and Chroma paths if overriding the defaults.

See [testing](TESTING.md), [API](API.md), and [retrieval](RAG_PIPELINE.md).
