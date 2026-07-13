# Installation Guide

Prerequisites: **Node.js 20+**, **npm**, a **Neon** account, and **Git**.

## 1. Clone and install

```bash
git clone https://github.com/<your-org>/bhumi-ai.git
cd bhumi-ai

# Client
cd client && npm install && cd ..

# Server
cd server && npm install && cd ..
```

## 2. Configure environment variables

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Fill in `server/.env` with your Neon connection strings and JWT secrets —
see [ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md) and
[NEON_SETUP.md](./NEON_SETUP.md).

## 3. Generate the Prisma client & push the schema

```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
cd ..
```

This creates the `users` table on your Neon database and confirms the
connection works end to end.

## 4. Seed the first Admin account (optional but recommended)

Public signup can only create staff accounts as `FIELD_OFFICER` — there's
no self-serve way to become `ADMIN`. Seed one:

```bash
cd server
ADMIN_EMAIL=you@annapurna.com ADMIN_PASSWORD=SomeStrongPassword! npm run prisma:seed
cd ..
```

Omit the env vars to get a dev-only default (`admin@bhumi.local` /
`ChangeMe123!`) — printed to the console, and fine for local use only.

## 5. Run both apps in development

In two terminals:

```bash
# Terminal 1 — API on http://localhost:5000
cd server && npm run dev

# Terminal 2 — client on http://localhost:5173
cd client && npm run dev
```

Open http://localhost:5173 — you'll land on **Sign up** (the app shell is
behind authentication). Either create a new account or log in with the
Admin account you just seeded. Once in, the Overview page's
**API Connection** card should read "Server responded — client and
server are wired correctly."

## 6. Verify the health endpoints directly (optional)

```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/v1/health
```

## 7. Try the auth API directly (optional)

```bash
# Register
curl -c cookies.txt -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Fetch the current user with the accessToken from the response above
curl http://localhost:5000/api/v1/auth/me -H "Authorization: Bearer <accessToken>"

# Refresh (uses the httpOnly cookie saved by -c above)
curl -b cookies.txt -c cookies.txt -X POST http://localhost:5000/api/v1/auth/refresh
```

## 8. Try the Farmers API directly (optional)

Reuse the `accessToken` from step 7 — Farmers & Farms requires any
authenticated staff role (`ADMIN`, `BRANCH_MANAGER`, `LOAN_OFFICER`, or
`FIELD_OFFICER`; a public signup defaults to `FIELD_OFFICER`, so a
freshly registered account already works):

```bash
TOKEN="<accessToken from step 7>"

# Register a farmer
curl -X POST http://localhost:5000/api/v1/farmers \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Ramesh Kumar","phone":"9876543210","village":"Sample Village","district":"Kalahandi","state":"Odisha"}'

# List farmers (use the "id" from the response above)
curl http://localhost:5000/api/v1/farmers -H "Authorization: Bearer $TOKEN"

# Add a farm to that farmer
curl -X POST http://localhost:5000/api/v1/farmers/<farmerId>/farms \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"label":"North plot","area":2.5,"areaUnit":"ACRE","primaryCrop":"Arhar"}'
```

Or just use the UI: log in, open **Farmers & Farms** in the sidebar, and
click **Register farmer**.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Client shows "Could not reach the server" | Confirm `server` is running on port 5000 and `client/.env`'s `VITE_API_BASE_URL` matches it. |
| `prisma generate` fails to fetch engines | You need outbound internet access to `binaries.prisma.sh`; corporate proxies/sandboxes sometimes block this. |
| `Missing required environment variables` on server boot | Only enforced when `NODE_ENV=production`. Fill in `server/.env` per `.env.example`. |
| CORS error in browser console | Add your client's origin to `CLIENT_URL` in `server/.env` (comma-separated for multiple origins). |
| Stuck on a loading spinner / bounced back to Login right after logging in | The refresh cookie needs `withCredentials: true` (already set in `client/src/services/api.js`) and a matching `CLIENT_URL` on the server for CORS to allow credentials. |
| "Session is no longer valid" right after registering/logging in | Confirm `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` are set and different from each other — an empty/shared secret will fail verification. |
| 403 on any `/farmers` or `/farms` route | Only staff roles can access this console. A `FARMER`-role account (not created by normal signup) is correctly blocked — this mirrors the PRD's farmer-facing surface being WhatsApp, not this web app. |
| A Field Officer can't see a farmer their colleague registered | That's by design — Field Officers only see farmers assigned to them (`fieldOfficerId`). Log in as `ADMIN`/`BRANCH_MANAGER`/`LOAN_OFFICER` to see the whole book. |
