# Deployment Guide

High-level flow for taking Bhumi AI from local machine to a live URL.
For step-by-step details, see the linked guides.

```
 ┌─────────────┐      push       ┌──────────────┐     build/deploy    ┌─────────────────────┐
 │  Local repo  │ ───────────────▶│    GitHub    │ ────────────────────▶│        Render        │
 └─────────────┘                 └──────────────┘                     │  • bhumi-ai-client    │
                                                                       │  • bhumi-ai-api  ─────┼──▶ Neon PostgreSQL
                                                                       └─────────────────────┘
```

## Order of operations (first deploy)

1. **[NEON_SETUP.md](./NEON_SETUP.md)** — create the database, get
   `DATABASE_URL` and `DIRECT_URL`.
2. **[GITHUB_SETUP.md](./GITHUB_SETUP.md)** — push this repository.
3. **[RENDER_SETUP.md](./RENDER_SETUP.md)** — create the API Web Service
   first (so you have its URL), then the client Static Site pointed at
   that URL, then circle back to set `CLIENT_URL` on the API service.
4. Run `npx prisma migrate deploy` once against the production database.
5. Confirm `GET /health`, `GET /api/v1/health`, and the client's Overview
   page all report a healthy, connected state.

## Ongoing deploys

Every `git push` to the tracked branch triggers Render to rebuild and
redeploy both services automatically. Database schema changes need an
explicit `npx prisma migrate deploy` (Render does not run migrations for
you on build).

## Environments

For a team beyond a single developer, consider:
- A `staging` Render environment group + a separate Neon branch/database,
  deployed from a `develop` branch.
- `production` deployed only from `main`, gated by required PR review.

## Rollback

Render keeps deploy history — use **Manual Deploy → Deploy a specific
commit** to roll back a service. Database rollbacks are your
responsibility: keep migrations small and reversible, and consider a
Neon branch snapshot before risky schema changes.
