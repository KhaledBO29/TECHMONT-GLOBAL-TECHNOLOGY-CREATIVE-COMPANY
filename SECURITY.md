# Security policy

Do not include credentials in issues, Pull Requests or frontend environment variables. Report a vulnerability privately to the repository owners through GitHub's private vulnerability reporting feature if enabled. If it is unavailable, contact the owners through an established private channel.

Contact requests are validated on the server. The Docker SSR server limits JSON bodies to 16 KB. The in-memory rate limit is best effort per process and does not coordinate across serverless instances. Configure a shared rate limiting service before exposing the form to sustained public traffic. Use verified Resend sender domains and keep API keys in deployment secrets.

Run `npm audit` and review Dependabot updates. Do not claim a vulnerability is fixed solely because it is in a development dependency; assess the affected execution path.
