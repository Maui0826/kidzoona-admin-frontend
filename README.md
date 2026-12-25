# Kidzoona Admin Frontend

## Status

Phase 1 frontend foundation is implemented as a separate React/TypeScript/Vite app. It contains an accessible shell, route setup, error boundary, a small health API client and focused tests. Authentication, staff/kiosk management, business screens and a released OpenAPI contract are **not implemented**.

## Pinned stack

| Component         |            Version |
| ----------------- | -----------------: |
| Node.js           | 26.15.1 (`.nvmrc`) |
| React / React DOM |             19.3.1 |
| React Router      |              8.5.5 |
| TypeScript        |              6.0.3 |
| Vite              |              8.4.6 |
| Vitest            |              5.1.2 |

Direct dependencies are exact; use `package-lock.json` with `npm ci` for reproducible installs. Plain CSS is the styling foundation: the repository had no existing style system, and this small shell needs no added UI dependency.

## Development

```sh
npm ci
npm run dev
```

Vite serves on its default local address and proxies `/api/*` to `http://127.0.0.1:3000`. The backend should be started separately. For another API origin, set the public, non-secret `VITE_API_BASE_URL` at build/runtime configuration. Vite variables are bundled and public; never put credentials or secrets in them. `.env.example` lists the variable name only; no `.env` file is used.

```sh
npm run typecheck
npm test
npm run lint
npm run format:check
npm run build
npm run preview
```

## Initial shell

The application checks backend readiness through `GET /api/v1/health/ready`, displays checking/ready/unavailable states, and can retry. It validates the small JSON response at runtime and converts transport, malformed payload and server errors to a safe unavailable state. Backend readiness requires a database connection, so the state remains unavailable until that dependency is configured.

No auth/session or storage mechanism exists. The frontend does not connect to MySQL, persist credentials or provide authoritative authorization. Future screens must use a released backend-owned OpenAPI snapshot before defining business DTOs.

## Repository boundary

This is an independent Git repository at `kidzoona_admin/frontend/`, with origin `https://github.com/Maui0826/kidzoona-admin-frontend.git`. Remote refs/default branch could not be confirmed in this run because the GitHub account connection requires reauthentication. No commit or push was made.
