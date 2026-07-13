# Environment Variables

## `client/.env`

| Variable | Required | Example | Notes |
|---|---|---|---|
| `VITE_API_BASE_URL` | Yes | `http://localhost:5000/api/v1` | Base URL the Axios instance (`src/services/api.js`) calls. Point this at your Render server URL in production. |

Vite only exposes variables prefixed `VITE_` to client code.

## `server/.env`

| Variable | Required | Example | Notes |
|---|---|---|---|
| `NODE_ENV` | No (default `development`) | `production` | Enforces required-var validation when `production`. |
| `PORT` | No (default `5000`) | `5000` | Render overrides this automatically via its own `PORT` — leave as-is. |
| `API_VERSION` | No (default `v1`) | `v1` | Prefixes all versioned routes: `/api/{API_VERSION}/...`. |
| `CLIENT_URL` | Yes in production | `https://bhumi-ai.onrender.com` | Comma-separated allowed CORS origins. |
| `DATABASE_URL` | Yes | Neon **pooled** connection string (port 6543) | Used at runtime by Prisma Client. See [NEON_SETUP.md](./NEON_SETUP.md). |
| `DIRECT_URL` | Yes | Neon **direct** connection string (port 5432) | Used by `prisma migrate` only. |
| `JWT_ACCESS_SECRET` | Yes | long random string | Signs short-lived access tokens, returned from `/auth/login` etc. and sent as `Authorization: Bearer <token>`. |
| `JWT_REFRESH_SECRET` | Yes | long random string, different from access | Signs the refresh token, set as an httpOnly cookie (`bhumi_refresh_token`, scoped to `/api/v1/auth`). |
| `JWT_ACCESS_EXPIRES_IN` | No (default `15m`) | `15m` | jsonwebtoken duration string. |
| `JWT_REFRESH_EXPIRES_IN` | No (default `7d`) | `7d` | jsonwebtoken duration string. |
| `BCRYPT_SALT_ROUNDS` | No (default `12`) | `12` | Cost factor for password hashing. |
| `CLOUDINARY_CLOUD_NAME` | No (future module) | — | Image storage, reserved. |
| `CLOUDINARY_API_KEY` | No (future module) | — | Image storage, reserved. |
| `CLOUDINARY_API_SECRET` | No (future module) | — | Image storage, reserved. |

### Generating JWT secrets

```bash
openssl rand -base64 48
```

Run twice — once for `JWT_ACCESS_SECRET`, once for `JWT_REFRESH_SECRET`.
Never reuse the same secret for both.

### Seed script variables (not in `.env`)

`npm run prisma:seed` creates the first ADMIN account. Pass these inline
rather than storing them in `.env` — they're only needed once:

```bash
ADMIN_EMAIL=admin@annapurna.com ADMIN_PASSWORD=SomeStrongPassword! npm run prisma:seed
```

Omit them and it falls back to `admin@bhumi.local` / `ChangeMe123!` —
fine for local dev, **not** for anything deployed.

### Never commit `.env`

Both `client/.gitignore` and `server/.gitignore` already exclude `.env*`
(except `.env.example`). Set the real values as **Environment Variables**
in Render's dashboard for deployed environments — see
[RENDER_SETUP.md](./RENDER_SETUP.md).
