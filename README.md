# PRIVANEX

## Local development

Requirements: Node.js and a local MongoDB server listening at `127.0.0.1:27017`.

1. Copy `server/.env.example` to `server/.env` if you need to change the default port or MongoDB URI.
2. Start the API: `cd server`, `npm install`, then `npm run dev`.
3. In a second terminal, start the frontend: `cd client`, `npm install`, then `npm run dev`.
4. Open the Vite URL shown in the client terminal. The Vite development server proxies `/api` requests to the Node API.

The early-access form stores name, normalized email, optional phone, AI workspace, and the optional ATS product-updates preference in the local `privanex` MongoDB database. Duplicate emails receive a conflict response.

The Vite proxy is for local development. A deployed frontend needs its API hosted and configured separately; do not point a public deployment at a developer's local MongoDB instance.

The production frontend API base is configured in `client/.env.production` and should expose `POST /api/early-access`. The API deployment must allow requests from the frontend origin.
