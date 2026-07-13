# Neon PostgreSQL Setup

1. Create an account at [neon.tech](https://neon.tech) and click **New Project**.
2. Name the project `bhumi-ai` and pick a region close to your Render
   deployment region (lower latency between API and DB).
3. Neon creates a default database and branch (`main`) automatically.
4. Open **Connection Details** on the project dashboard. You'll see two
   connection strings:
   - **Pooled connection** (host contains `-pooler`, port `6543`) → use
     for `DATABASE_URL`. This is what your running server should use for
     normal queries, since Render's free/starter instances open many
     short-lived connections that a pooler handles far better than a
     direct connection.
   - **Direct connection** (no `-pooler`, port `5432`) → use for
     `DIRECT_URL`. Prisma Migrate needs a direct connection to run schema
     changes; it cannot run migrations through the pooler.
5. Copy both into `server/.env`:
   ```
   DATABASE_URL="postgresql://USER:PASSWORD@ep-xxxx-pooler.region.aws.neon.tech/bhumi_ai?sslmode=require"
   DIRECT_URL="postgresql://USER:PASSWORD@ep-xxxx.region.aws.neon.tech/bhumi_ai?sslmode=require"
   ```
6. Push the schema (currently `User`, `Farmer`, and `Farm` from the Auth
   and Farmer & Farm Management modules):
   ```bash
   cd server
   npx prisma generate
   npx prisma migrate dev --name init
   ```
7. Confirm it worked either via `npx prisma studio` (opens a browser UI
   against your Neon database) or by hitting `GET /api/v1/health` and
   checking `"database": "connected"` in the response.

## Notes for future modules

- Every business model (Farmer, Loan, Crop, ...) gets added to
  `server/prisma/schema.prisma`, followed by `npx prisma migrate dev
  --name <change>`.
- Neon supports branching — consider a separate branch/database per
  environment (`dev`, `staging`, `production`) as the schema grows.
- `sslmode=require` is mandatory; Neon does not accept unencrypted
  connections.
