# ADR 0001: Angular platform

Status: Accepted on 2026-12-10

## Context

The TECHMONT engineering standard explicitly selects Angular instead of Next.js and React. The repository had only a README, so no application migration was required.

## Decision

Use supported Angular 22 with Node 24, strict TypeScript 6.0, standalone components, lazy routes, Signals, Reactive Forms and Angular SSR. Prerender corporate pages. Keep a small Node contact endpoint shared by Docker SSR and Vercel Functions. No database or NestJS is needed for the current scope.

## Consequences

Corporate routes can be served as static HTML with hydration. The contact service requires Resend credentials. An in-memory rate limit is suitable for initial low traffic but needs a shared store for scale. `lucide-angular` was not installed because its published peer dependency range stopped at Angular 21 when checked; symbols in the current UI are text or CSS.
