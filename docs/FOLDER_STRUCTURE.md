# Folder Structure

```
bhumi-ai/
├── client/                      # React (Vite) frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/              # Static images, fonts
│   │   ├── components/
│   │   │   ├── common/          # LoadingSpinner, ProtectedRoute, GuestRoute,
│   │   │   │                    # FormField, BhumiMark, Modal, ConfirmDialog,
│   │   │   │                    # Pagination
│   │   │   ├── layout/          # Sidebar, Navbar (user menu + logout)
│   │   │   └── farmers/         # FarmerFormModal, FarmFormModal
│   │   ├── layouts/             # MainLayout, AuthLayout
│   │   ├── pages/
│   │   │   ├── auth/             # Login.jsx, Signup.jsx
│   │   │   ├── farmers/          # FarmersList.jsx, FarmerDetail.jsx
│   │   │   ├── Home.jsx
│   │   │   └── NotFound.jsx
│   │   ├── routes/               # AppRoutes.jsx — central route config
│   │   ├── hooks/                # useAuth, useTheme
│   │   ├── services/              # api.js (Axios + refresh interceptor),
│   │   │                          # authService.js, farmerService.js,
│   │   │                          # healthService.js
│   │   ├── utils/                # constants.js (incl. STAFF_ROLES), tokenStorage.js
│   │   ├── context/               # ThemeContext, AuthContext
│   │   ├── styles/                # index.css — Tailwind + design tokens
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── jsconfig.json             # "@/" path alias for editors
│   └── package.json
│
├── server/                       # Express backend
│   ├── controllers/               # auth, health, farmer, farm
│   ├── routes/
│   │   └── v1/                    # auth, health, farmer, farm — index.js aggregates all
│   ├── middlewares/                # auth (JWT), rbac, validate (Zod),
│   │                                # rateLimiter, error, notFound
│   ├── services/                   # auth, farmer, farm — business logic layer
│   ├── config/                     # env, db (Prisma client), cors, cookie
│   ├── utils/                      # roles (incl. STAFF_ROLES), jwt, password,
│   │                                # ApiError, apiResponse, asyncHandler
│   ├── prisma/
│   │   ├── schema.prisma           # Datasource, generator, User/Farmer/Farm models
│   │   └── seed.js                 # Creates the first ADMIN account
│   ├── validations/                 # auth, farmer, farm (Zod schemas)
│   ├── app.js                       # Express app: middleware pipeline + routes
│   └── server.js                    # Entry point: starts HTTP server
│
├── docs/                             # This documentation set
├── .github/
│   └── workflows/ci.yml              # Lint + build CI
├── README.md
└── .gitignore
```

## Why this shape

- **Client and server are fully independent** — separate `package.json`,
  separate deploys (Render Static Site + Render Web Service), connected
  only by `VITE_API_BASE_URL` / `CLIENT_URL`.
- **`routes/v1/`** exists so a `v2` can be added later without touching
  v1 consumers — add `routes/v2/` and mount it alongside in `app.js`.
- **Every business module** (Auth, Farmer & Farm, and every one after —
  Loans, Underwriting, ...) adds one file to `controllers/`, `routes/v1/`,
  `services/`, and `validations/` each. Farmer & Farm Management followed
  the exact pattern Auth established — the shape never has to change.
- **Auth split across layers on purpose, and Farmer/Farm follow suit**:
  `utils/*.util.js` hold pure functions; `services/*.service.js` hold the
  business rules (uniqueness checks, field-officer data scoping, soft
  deletes); `controllers/*.controller.js` only translate HTTP ↔ service
  calls. This keeps business logic testable without spinning up Express.
- **Nested vs. flat routes**: farms are created via
  `POST /farmers/:farmerId/farms` (nested — a farm always belongs to a
  farmer) but read/updated/deleted via `/farms/:id` directly (flat — once
  you have a farm's id, you shouldn't need its farmer's id too). Both
  routers still enforce the same field-officer scoping through
  `farmer.service.js`'s `assertAccessible`.
- **Farmer and Farm have no relation to satellite/GIS data yet** — that's
  Layer 1 (Rural Data Lake), a future module. This module only stores
  what a field officer can type in by hand: address fields and an
  optional single lat/lng point, not a polygon.
