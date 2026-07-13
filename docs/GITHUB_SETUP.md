# GitHub Setup

1. Create a new **empty** repository (no README/gitignore/license — this
   project already has them) at `github.com/<your-org>/bhumi-ai`.
2. Push the local project:
   ```bash
   cd bhumi-ai
   git init
   git add .
   git commit -m "Module 0: project foundation"
   git branch -M main
   git remote add origin https://github.com/<your-org>/bhumi-ai.git
   git push -u origin main
   ```
3. (Recommended) Create a `develop` branch for ongoing module work and
   protect `main` — require PRs and passing CI before merging:
   **Settings → Branches → Branch protection rules**.
4. The included `.github/workflows/ci.yml` runs automatically on every
   push/PR to `main`/`develop`: it lints and builds the client, and
   validates the Prisma schema for the server. No secrets are required
   for CI to pass on Module 0 (it falls back to a dummy `DATABASE_URL`
   just to validate schema syntax).
5. If you later want CI to run real migrations against a database, add
   `DATABASE_URL` / `DIRECT_URL` as **Repository secrets**:
   **Settings → Secrets and variables → Actions → New repository secret**.

## Connecting to Render

Render deploys directly from this GitHub repo — see
[RENDER_SETUP.md](./RENDER_SETUP.md). Every push to `main` (or whichever
branch you configure) triggers an automatic redeploy of both services.
