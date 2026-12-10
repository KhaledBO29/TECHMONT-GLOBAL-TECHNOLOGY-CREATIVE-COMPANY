# Deployment

Vercel Git integration is the intended deployment strategy. Import the repository with the Angular framework preset, Node 24, `npm ci`, and `npm run build`. Verify the detected Angular output and SSR adapter in Vercel's project settings before activating the production domain. Set `main` as the production branch; preview branches should not receive the production domain. Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as server environment variables.

Angular SSR's `security.allowedHosts` currently permits localhost and Vercel preview hosts. Add each verified custom domain to that allowlist before connecting it.
For the Node SSR server, the same domain can also be supplied through the server-only `NG_ALLOWED_HOSTS` environment variable as a comma-separated list.

The `api/contact.ts` function uses the same contact logic as the Docker SSR server. A Vercel preview should be tested for deep links, prerendered pages, SSR response, and contact delivery before production promotion. GitHub Actions validates but does not deploy, preventing duplicate deployments. No Vercel project, domain or preview URL has been configured by this repository.

For a container build, use `docker build --target production -t techmont .` and run it with port 4200 and the three contact variables. The container serves Angular SSR from Node, not a static Nginx server.
