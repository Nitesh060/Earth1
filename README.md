# Bhumi AI — Rural Intelligence Platform

> **Module 2: Farmer & Farm Management.** Modules 0 (foundation) and 1
> (authentication) are complete; this adds the platform's first business
> records — Farmers and their Farms — with search, filtering, and
> field-officer data scoping. Loans, Underwriting, Copilot, Diagnosis,
> Insurance, and Analytics are still not implemented — they're added one
> module at a time on top of this foundation.

## What Bhumi AI is

Per the product brief, Bhumi AI is a six-layer rural intelligence
platform connecting farmers, Annapurna (NBFC-MFI), banks, insurers, and
input companies around one shared data foundation — satellite imagery,
weather, financial history, and ground truth — to make lending sizing,
crop advisory, disease diagnosis, underwriting, and insurance
verifiable and data-driven instead of declaration-based.

| Layer | Module |
|---|---|
| L1 | Rural Data Lake |
| L2 | AI Intelligence Engine |
| L3 | Farmer Copilot |
| L4 | Photo-Based AI |
| L5 | Underwriting Engine |
| L6 | Insurance Platform |

Each layer becomes its own module built on this foundation — see
`docs/` for how new modules plug in without changing the architecture.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router DOM, Axios, React Hook Form, Lucide React / React Icons, Recharts |
| Backend | Node.js, Express.js |
| Database | Neon PostgreSQL |
| ORM | Prisma |
| Auth | JWT (access + httpOnly-cookie refresh) + bcrypt — signup, login, logout, silent refresh, RBAC all live |
| Deployment | GitHub → Render, Neon PostgreSQL |
| Image storage | Cloudinary (reserved for future modules) |

## Quick start

```bash
# 1. Install
cd client && npm install && cd ../server && npm install && cd ..

# 2. Configure
cp client/.env.example client/.env
cp server/.env.example server/.env
# fill in server/.env with your Neon connection strings + JWT secrets

# 3. Database
cd server && npx prisma generate && npx prisma migrate dev --name init && cd ..

# Optional: seed the first Admin account (public signup can't create one)
cd server && npm run prisma:seed && cd ..

# 4. Run (two terminals)
cd server && npm run dev     # http://localhost:5000
cd client && npm run dev     # http://localhost:5173
```

Visit http://localhost:5173 — you'll land on **Sign up**, since the app
shell is now behind authentication. Create an account (always created as
`FIELD_OFFICER`) or log in with the seeded Admin account, then open
**Farmers & Farms** in the sidebar.

Full walkthrough: [docs/INSTALLATION.md](./docs/INSTALLATION.md).

## Documentation

| Doc | Covers |
|---|---|
| [docs/INSTALLATION.md](./docs/INSTALLATION.md) | Local setup, step by step |
| [docs/FOLDER_STRUCTURE.md](./docs/FOLDER_STRUCTURE.md) | What lives where, and why |
| [docs/ENVIRONMENT_VARIABLES.md](./docs/ENVIRONMENT_VARIABLES.md) | Every env var, client and server |
| [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) | GitHub → Render → Neon, end to end |
| [docs/GITHUB_SETUP.md](./docs/GITHUB_SETUP.md) | Repo, branches, CI |
| [docs/RENDER_SETUP.md](./docs/RENDER_SETUP.md) | Web Service + Static Site config |
| [docs/NEON_SETUP.md](./docs/NEON_SETUP.md) | Database + pooled/direct connection strings |

## What's built vs. reserved

**Built in Module 0 — Foundation**
- Monorepo structure (`client/`, `server/`, `docs/`, `.github/`)
- React shell: responsive Sidebar + Navbar, 404 page, loading spinner,
  dark/light theme, `@/` path aliasing
- Express API: CORS, Helmet, Morgan, dotenv, centralized error handling,
  versioned routes (`/api/v1`), a real `/health` endpoint backed by a
  live Prisma → Neon round-trip
- Prisma connected to Neon
- CI (lint + build client, validate server schema), deployment docs

**Built in Module 1 — Authentication**
- `User` model (Prisma) with the five PRD roles (Admin, Branch Manager,
  Loan Officer, Field Officer, Farmer) — the platform's first business
  table
- `POST /api/v1/auth/register`, `/login`, `/refresh`, `/logout`,
  `GET /me` — short-lived JWT access tokens + an httpOnly-cookie refresh
  token, rotated on every refresh, invalidated instantly on logout via a
  `tokenVersion` check (no server-side token blacklist needed)
- Password hashing (bcrypt), request validation (Zod), rate limiting on
  login/register, RBAC middleware (`authorize(...roles)`)
- Client: Login and Signup pages, `AuthContext` with silent-refresh
  bootstrap on page load, an Axios interceptor that transparently
  refreshes an expired access token and retries the original request,
  `ProtectedRoute` / `GuestRoute` route guards, a real user menu
  (initials, name, role, logout) in the Navbar
- A seed script (`server/prisma/seed.js`) creates the first ADMIN
  account. Public signup can only create the four non-Admin roles
  (defaulting to `FIELD_OFFICER`) — this web app is Annapurna's internal
  staff console, not the farmer-facing WhatsApp Copilot, so Admin
  accounts are provisioned deliberately, not self-served

**Built in Module 2 — Farmer & Farm Management**
- `Farmer` and `Farm` models (Prisma) — the platform's first non-auth
  business tables. Farms deliberately do **not** store satellite
  polygons/NDVI — that's Layer 1/2 territory, a future module; this
  captures what a field officer records by hand today
- `POST/GET/PATCH/DELETE /api/v1/farmers`, nested
  `POST/GET /api/v1/farmers/:farmerId/farms`, and
  `GET/PATCH/DELETE /api/v1/farms/:id` — all staff-only (`FARMER`-role
  accounts get a 403, consistent with this being an internal console)
- **Field-officer data scoping**: a Field Officer only sees farmers
  they personally manage; Admin/Branch Manager/Loan Officer see the
  whole book — enforced server-side in `farmer.service.js`, not just
  hidden in the UI
- Deletes are soft (`isActive: false`) — audit history is preserved
- Aadhaar is masked at the API boundary (`XXXX-XXXX-1234`) and never
  returned in full; edit forms never pre-fill it
- Client: Farmers list (search, pagination), Farmer detail (profile +
  farms), create/edit modals for both, deactivate confirmations — wired
  into the sidebar

**Explicitly not built yet** (per scope)
- Dashboard content beyond the foundation/status page
- User management UI (inviting staff, changing roles, deactivating users)
- Loan, Underwriting, Weather, Maps, AI, Insurance, Reports, Analytics
  modules
- Satellite/GIS data on farms (Rural Data Lake — Layer 1)

Each will be requested and built as its own module.

## License

Proprietary — Annapurna Finance Private Limited / internal project.
