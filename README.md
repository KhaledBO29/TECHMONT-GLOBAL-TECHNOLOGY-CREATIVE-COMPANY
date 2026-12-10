# TECHMONT

**From the South. For the World.**

TECHMONT is a multidisciplinary technology and creative company based in southern Colombia. This repository contains its bilingual corporate site and commercial contact endpoint.

## Status

Version `0.1.0` is an initial implementation. The project contains 11 prerendered corporate routes, a responsive design system, and a validated contact endpoint. Portfolio case studies, real team profiles, editorial articles, verified domains, and production email credentials are pending from the owners. No production deployment is claimed.

## Architecture

Angular 22 standalone components use lazy routes, Signals for local language state, Reactive Forms for contact, and Angular SSR with prerendered corporate pages. The Node SSR server also exposes `/api/contact`; the same server logic is available to Vercel Functions. Resend delivers email when configured. No database or independent backend is needed.

```mermaid
flowchart LR
  Visitor --> Angular[Angular routes and forms]
  Angular --> API[Contact endpoint]
  API --> Validation[Zod validation and rate limit]
  Validation --> Resend
  Angular --> SSR[Angular SSR and prerender]
```

See [architecture decisions](docs/adr/0001-angular-platform.md) and [deployment notes](docs/deployment.md).

## Requirements

- Node.js 24.15 or later within Angular 22's supported range, and npm 11
- Or Git, Docker and Docker Compose for container development

Angular's [official compatibility table](https://angular.dev/reference/versions) lists Angular 22 with Node `^22.22.3 || ^24.15.0 || ^26.0.0`, TypeScript `>=6.0.0 <6.1.0`, and RxJS `^6.5.3 || ^7.4.0`.

## Local development

```sh
npm ci
npm start
```

Open `http://localhost:4200`. For a production build and SSR server:

```sh
npm run build
npm run serve:ssr:techmont
```

## Docker development

```sh
docker compose up --build
docker compose up -d
docker compose logs -f
docker compose ps
docker compose down
docker compose build
```

The default Compose service mounts the workspace and keeps `node_modules` in a named volume. Angular listens on `0.0.0.0:4200` and polls for cross platform file changes. Rebuild after dependency changes. A VS Code Dev Container is provided in `.devcontainer/`.

## Environment

Copy `.env.example` to `.env` locally. `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are required for email delivery. Never put these values in frontend files or commit `.env`. Without them the API returns `503` and the form reports a delivery failure. The `FROM` address must be verified with Resend.

## Quality checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:unit
npm run test:server
npm run test:e2e
npm run build
npm audit --audit-level=high
```

Playwright browsers may need `npx playwright install chromium`. CI runs the checks available in `.github/workflows/ci.yml`; Docker image validation is in `docker.yml`. A meaningful 80% coverage target applies to business logic as it grows.

## GitFlow and contributions

`main` is stable production and `develop` is integration. Create `feature/*` and `bugfix/*` branches from `develop`, `release/*` from `develop`, and `hotfix/*` from `main`. Merge through reviewed Pull Requests and preserve published history. Commit messages follow Conventional Commits. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security and deployment

The server validates input, limits request body size in Docker, uses a honeypot, and applies a best effort in-memory rate limit. A distributed rate limiter is required before high volume public use. See [SECURITY.md](SECURITY.md) and [deployment guidance](docs/deployment.md). Vercel Git integration is the intended deployment path; no deployment credentials or domain configuration are stored here.

License selection is pending the owners.
