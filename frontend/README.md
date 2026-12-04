# Lumina Travel frontend

Run `npm ci` and `npm run dev` from this directory. The development site normally runs at `http://localhost:5173`. Set `VITE_API_BASE_URL` in a local environment file to use a different API address. See the [backend setup](../backend/README.md) for the assistant and the protected knowledge base.

The home page has a local catalog of six destinations. Search matches destination names, regions, landscapes, and descriptions. The region selector and name sort apply to the matching cards. Each card links to a dedicated destination page. The AI Trip Planner at `/planner` streams answers and displays excerpts from retrieved sources when available. Trip ideas are example itineraries for independent planning. They are not bookable packages.

The admin dashboard leads to the knowledge base, which displays documents returned by the API after token authentication.

Run `npm run build` for the production bundle and `npm run lint` for the repository-wide frontend lint check.
