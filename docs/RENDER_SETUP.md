# Render Setup

Bhumi AI deploys as **two separate Render services** from the same
GitHub repo: a Static Site for `client/` and a Web Service for `server/`.

## 1. Server — Web Service

1. Render dashboard → **New → Web Service** → connect the `bhumi-ai` repo.
2. Configure:
   | Setting | Value |
   |---|---|
   | Name | `bhumi-ai-api` |
   | Root Directory | `server` |
   | Runtime | Node |
   | Build Command | `npm install && npx prisma generate` |
   | Start Command | `npm start` |
   | Instance Type | Starter (or higher) |
3. Add environment variables (Render → **Environment**), matching
   `server/.env.example`: `NODE_ENV=production`, `DATABASE_URL`,
   `DIRECT_URL`, `CLIENT_URL` (set this to your client's Render URL once
   you have it), `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, etc. Render
   sets `PORT` automatically — don't override it.
4. Set the **Health Check Path** to `/health`.
5. Deploy. Once live, run the first migration against Neon from your
   local machine (or a Render Shell):
   ```bash
   npx prisma migrate deploy
   ```

## 2. Client — Static Site

1. Render dashboard → **New → Static Site** → same repo.
2. Configure:
   | Setting | Value |
   |---|---|
   | Name | `bhumi-ai-client` |
   | Root Directory | `client` |
   | Build Command | `npm install && npm run build` |
   | Publish Directory | `dist` |
3. Add environment variable `VITE_API_BASE_URL` = your server's Render
   URL + `/api/v1`, e.g. `https://bhumi-ai-api.onrender.com/api/v1`.
4. Add a rewrite rule so client-side routing works on refresh:
   **Redirects/Rewrites** → source `/*`, destination `/index.html`,
   action `Rewrite`.
5. Deploy. Once live, go back to the server's environment variables and
   set `CLIENT_URL` to this static site's URL, then redeploy the server
   so CORS allows it.

## Verifying the deployment

- `https://bhumi-ai-api.onrender.com/health` → `{"success":true,...}`
- `https://bhumi-ai-api.onrender.com/api/v1/health` → `"database":"connected"`
- `https://bhumi-ai-client.onrender.com` → Overview page shows the API
  Connection card as green/online.

## Notes

- Render's free tier spins services down after inactivity — the first
  request after idle can take 30–60s. Fine for development, worth
  upgrading before any real demo or launch.
- Every subsequent module's build/start commands stay identical — only
  `server/prisma/schema.prisma` and route files grow.
