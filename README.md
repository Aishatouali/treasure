# PropSpace — Property Listing App

A full-stack real-time property marketplace where users can list, view, update, and
delete properties for rent or sale. Includes JWT authentication, a public filterable
feed, a private "My Listings" dashboard, and account/profile management.

**Stack:** React + Vite + Tailwind CSS · Node.js + Express · MongoDB (Mongoose)

---

## Project structure

```
propspace/
├── server/        # Node + Express + MongoDB API
│   └── src/
│       ├── config/        # DB connection
│       ├── models/        # User, Property (Mongoose schemas)
│       ├── middleware/    # auth (JWT), error handler
│       ├── controllers/   # business logic
│       ├── routes/        # thin routing layer
│       └── utils/         # token gen, async wrapper, seed script
└── client/        # React + Vite + Tailwind frontend
    └── src/
        ├── api/           # axios client w/ token interceptor
        ├── context/       # AuthContext
        ├── components/    # Navbar, PropertyCard, FilterSidebar, forms, states
        └── pages/         # Home, Properties, Detail, Login, Register, Dashboard, Profile
```

---

## Getting started

### Prerequisites
- Node.js 18+
- A MongoDB database — either local (`mongod`) or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

### 1. Backend

```bash
cd server
cp .env.example .env          # then edit MONGO_URI and JWT_SECRET
npm install
npm run seed                  # optional: loads a demo user + sample listings
npm run dev                   # starts API on http://localhost:5000
```

Demo account created by the seed script:
- **Email:** `demo@propspace.app`
- **Password:** `demo123`

### 2. Frontend

```bash
cd client
cp .env.example .env          # VITE_API_URL defaults to http://localhost:5000/api
npm install
npm run dev                   # starts app on http://localhost:5173
```

Open http://localhost:5173.

---

## API reference

| Method | Endpoint                  | Auth | Description                          |
|--------|---------------------------|------|--------------------------------------|
| POST   | `/api/auth/register`      | —    | Create account (returns JWT)         |
| POST   | `/api/auth/login`         | —    | Log in (returns JWT)                 |
| GET    | `/api/auth/me`            | ✓    | Current user                         |
| PUT    | `/api/users/profile`      | ✓    | Update name / phone / avatar         |
| PUT    | `/api/users/password`     | ✓    | Change password (verifies old)       |
| GET    | `/api/properties`         | —    | Public feed + filters (city, price…) |
| GET    | `/api/properties/mine`    | ✓    | The current user's listings          |
| GET    | `/api/properties/:id`     | —    | Single listing                       |
| POST   | `/api/properties`         | ✓    | Create listing                       |
| PUT    | `/api/properties/:id`     | ✓    | Update (author only → 403 otherwise) |
| DELETE | `/api/properties/:id`     | ✓    | Delete (author only → 403 otherwise) |

**Status codes:** `200`/`201` success · `400` invalid input · `401` bad/missing token ·
`403` cross-user modification · `404` not found.

---

## Security notes
- Passwords are salted and hashed with bcrypt (cost factor 12) and never returned by the API.
- Routes are protected by JWT middleware; ownership is verified server-side on every
  update/delete, so the backend never trusts client-side state.
- Auth endpoints are rate-limited to slow brute-force attempts.

---

## Submitting (per project instructions)
1. Create a new **public** GitHub repository.
2. Push this entire `propspace` folder to it.
3. Copy the repository URL and submit it via the project form:
   https://forms.gle/iNVWSozYFX2BoKqaA
4. Keep the repo public until grading is complete.
