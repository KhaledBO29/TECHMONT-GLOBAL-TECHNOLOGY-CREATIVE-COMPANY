# TECHMONT agent rules

Read this file before changing the repository.

## Identity and architecture

TECHMONT is a bilingual technology and creative company. Preserve the phrase “From the South. For the World.” Use Angular 22, TypeScript strict mode, standalone components, Signals, lazy routes, Reactive Forms, SCSS, Tailwind and Angular SSR. Keep frontend features under `src/app/features`, shared state under `src/app/core`, and server-only code under `src/server`. Add complexity only when the requirements justify it. Do not invent client work, team identities, jobs or editorial articles.

## Conventions

Use descriptive kebab-case file names and PascalCase component classes. Keep commercial copy in English and Spanish. Prefer Angular templates and safe interpolation; do not inject unsanitized HTML. Never expose secrets through browser code. Validate server inputs. Add an ADR for a significant architecture change.

## Git and releases

Never develop directly on `main`. Start features and bugfixes from `develop`; use Pull Requests to integrate. Releases branch from `develop`, hotfixes from `main`. Do not force push shared branches or rewrite published history. Use Conventional Commits (`type(scope): description`) and semantic versions. Keep `CHANGELOG.md` current. Do not claim CI, approvals, deployments or test results that did not occur.

## Docker and quality

Keep the multi-stage Dockerfile and Compose environment reproducible with `npm ci`. Do not copy host `node_modules` into an image. Before requesting review, run formatting, lint, typecheck, relevant unit and end-to-end tests, build, and dependency audit. Verify accessibility and responsive behavior for visual changes. Document any check that could not run.

## Definition of Done

A feature meets its requirements, builds, passes relevant checks, has meaningful tests, follows the design system, works on mobile and keyboard, contains no secrets, updates documentation when needed, and is committed on an appropriate branch for PR review.
