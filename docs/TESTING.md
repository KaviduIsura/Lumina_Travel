# Testing

```sh
# From frontend/
npm run lint
npm test
npm run build
```

```sh
# From backend/
env/bin/python -m pip check
PYTHONDONTWRITEBYTECODE=1 env/bin/python -m unittest discover -s tests -v
```

The backend test suite creates temporary Chroma stores and uploads. It checks the authorization boundary, upload and deletion lifecycle, rollback, public source eligibility, session isolation, and streaming errors. A separate process checks that the seeded offline demo starts without a provider key and returns an actual guide excerpt plus citation. JavaScript tests cover fragmented UTF-8, error termination, and abort cleanup.

For a browser walkthrough, use the [offline demo setup](DEVELOPMENT.md). Check the mobile drawer, search and filters, destination and itinerary URLs, planner draft links, answer and source excerpts, and the admin token gate. Live model generation and a hosted deployment require their own verification.

The repository includes a GitHub Actions workflow for the same build and test commands.
