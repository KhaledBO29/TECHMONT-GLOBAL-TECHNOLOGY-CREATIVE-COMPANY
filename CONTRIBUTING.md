# Contributing

1. Start from a clean `develop` and create a focused `feature/<topic>` or `bugfix/<topic>` branch.
2. Install with `npm ci`; use `npm start` or `docker compose up --build`.
3. Keep components standalone and lazy loaded. Add tests for behavior and an ADR for major design decisions.
4. Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:unit`, and `npm run build` before opening a PR. Run Playwright for user flow changes.
5. Commit with Conventional Commits and open a PR to `develop` using the template. Do not self-report an approval.

Repository administrators should protect `main` and `develop`: require PRs, passing CI, resolved conversations and at least one human approval when reviewers are available; block force pushes and branch deletion. These remote settings must be applied in GitHub by an authorized administrator.
