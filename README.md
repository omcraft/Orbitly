# Orbitly — SaaS CRM Landing Page & Product Inquiry System

Assignment submission for the **React Full Stack Intern** position at HelloAaye.

A responsive landing page for a fictional SaaS CRM product ("Orbitly"), built to mirror what a
Salesforce-style product marketing site would need, plus a working Product Inquiry system backed
by a REST API and MongoDB.

- **Frontend:** React 18 + Vite, plain CSS (custom design system, no UI framework)
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Live demo:** _add your deployed URL here after deploying (see Deployment section)_
- **Repo:** _add your GitHub URL here after pushing_

---

## Table of contents

1. [Project setup](#project-setup)
2. [Folder structure](#folder-structure)
3. [Technology stack](#technology-stack)
4. [API documentation](#api-documentation)
5. [Design notes](#design-notes)
6. [Testing](#testing)
7. [Docker](#docker)
8. [Deployment](#deployment)

---

## Project setup

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- (Optional) Docker & Docker Compose, if you'd rather skip local installs

### 1. Backend

```bash
cd backend
cp .env.example .env      # then edit MONGO_URI if you're using Atlas
npm install
npm run dev                # starts on http://localhost:5000 (nodemon, auto-restarts)
# or: npm start             # plain node, no auto-restart
```

Verify it's up: `curl http://localhost:5000/api/health` should return
`{"success":true,"message":"Orbitly API is running"}`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env       # VITE_API_URL defaults to http://localhost:5000/api
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173`. The Product Inquiry form at the bottom of the page submits to the
running backend.

### 3. Run both with Docker instead (optional)

```bash
docker compose up --build
```

This starts MongoDB, the API (port 5000), and an nginx-served production build of the frontend
(port 5173) together. See [Docker](#docker) below for details.

---

## Folder structure

```
orbitly/
├── backend/
│   ├── config/
│   │   └── db.js                  # Mongoose connection
│   ├── controllers/
│   │   └── inquiryController.js   # Route handler logic (CRUD)
│   ├── middleware/
│   │   ├── validateInquiry.js     # Request-level field validation
│   │   └── errorHandler.js        # Centralized 404 + error responses
│   ├── models/
│   │   └── Inquiry.js             # Mongoose schema
│   ├── routes/
│   │   └── inquiryRoutes.js       # /api/inquiry route wiring
│   ├── tests/
│   │   └── validateInquiry.test.js
│   ├── server.js                  # Express app entry point
│   ├── Dockerfile
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── orbit-mark.svg
│   ├── src/
│   │   ├── api/
│   │   │   └── inquiryApi.js      # fetch wrapper for the backend API
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   └── Icon.jsx       # shared inline icon set
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── LogoStrip.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── InquiryForm.jsx    # the Product Inquiry form
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── ThemeContext.jsx   # dark mode (persisted to localStorage)
│   │   ├── data/
│   │   │   └── content.js         # static copy: features, pricing, FAQ, etc.
│   │   ├── hooks/
│   │   │   └── useInquiryForm.js  # form state, validation, submit handling
│   │   ├── pages/
│   │   │   └── AdminDashboard.jsx # search/filter/paginate/delete inquiries
│   │   ├── styles/
│   │   │   └── index.css          # design tokens + all component styles
│   │   ├── App.jsx                # hash-based routing between site and admin
│   │   └── main.jsx
│   ├── index.html
│   ├── Dockerfile
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## Technology stack

| Layer      | Choice                                   | Why |
|------------|-------------------------------------------|-----|
| Frontend   | React 18 (Vite)                           | Fast dev server, minimal config, matches the assignment's mandatory stack |
| Styling    | Plain CSS with custom properties          | Full control over a distinctive design system without a framework's default look |
| Backend    | Node.js + Express                         | Required by the assignment; simple, well-understood REST layer |
| Database   | MongoDB + Mongoose                        | Schema validation, timestamps, and a fast fit for the Inquiry document shape |
| Testing    | Jest                                      | Unit tests for the validation middleware |
| Container  | Docker + Docker Compose                   | One-command local spin-up of Mongo + API + frontend |

No React component libraries or CSS frameworks were used — layout, the form, the accordion, the
pricing toggle, and the orbit animation in the hero are all hand-built.

---

## API documentation

Base URL: `http://localhost:5000/api`

### `GET /api/health`
Health check. Returns `200` with `{ success: true, message: "Orbitly API is running" }`.

### `POST /api/inquiry`
Create a new product inquiry.

**Body (JSON):**
```json
{
  "fullName": "Jane Doe",
  "companyName": "Acme Inc",
  "email": "jane@acme.com",
  "phone": "+1 555-123-4567",
  "country": "United States",
  "industry": "Technology / SaaS",
  "companySize": "11-50",
  "message": "We'd like a demo for our sales team."
}
```

- `companySize` must be one of: `1-10`, `11-50`, `51-200`, `201-500`, `500+`
- All fields are required; `email` and `phone` are format-validated; `message` must be ≥ 10 characters

**Success — `201 Created`:**
```json
{ "success": true, "data": { "_id": "...", "fullName": "Jane Doe", "...": "...", "createdAt": "..." } }
```

**Validation failure — `400 Bad Request`:**
```json
{ "success": false, "errors": { "email": "Enter a valid email address" } }
```

### `GET /api/inquiry`
List inquiries, newest first. Supports optional query params:

| Param        | Description                                      |
|--------------|---------------------------------------------------|
| `search`     | Case-insensitive match against name, company, email |
| `industry`   | Exact match filter |
| `companySize`| Exact match filter |
| `status`     | `new` \| `contacted` \| `closed` |
| `page`       | Default `1` |
| `limit`      | Default `20`, max `100` |

**Response — `200 OK`:**
```json
{ "success": true, "count": 20, "total": 57, "page": 1, "pages": 3, "data": [ /* inquiries */ ] }
```

### `GET /api/inquiry/:id`
Fetch a single inquiry by id. `404` if not found.

### `DELETE /api/inquiry/:id`
Delete an inquiry by id.

**Response — `200 OK`:**
```json
{ "success": true, "data": { "id": "..." } }
```

---

## Design notes

The product concept — "keep every deal in orbit" — drives the visual identity: a hero animation
of deal "planets" (small pipeline chips) circling a central pipeline-value "sun" on dashed
orbit rings, built in pure CSS and respecting `prefers-reduced-motion`. Typography pairs
**Space Grotesk** (display) with **Inter** (body) and **IBM Plex Mono** (data figures, pricing,
eyebrows) to keep numbers and labels feeling like real product data rather than marketing copy.

Color tokens (`src/styles/index.css`, `:root` and `[data-theme='dark']`):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eef1f6` | `#0b0e17` | Page background |
| `--surface` | `#ffffff` | `#131a2b` | Cards, form, navbar |
| `--ink` | `#131a2b` | `#eef1f6` | Primary text |
| `--accent` | `#f2a93b` | same | Primary CTA / "sun" |
| `--accent-2` | `#2bb7a0` | `#35d1b8` | Secondary accent / links |

## Admin dashboard

Available at `http://localhost:5173/#/admin` (linked from the footer of the landing page).
Lists all submitted inquiries against the `GET /api/inquiry` endpoint, with:

- Debounced search across name, company, and email
- Filters for industry, company size, and status
- Pagination (10 per page)
- Delete, with a confirm prompt, backed by `DELETE /api/inquiry/:id`
- Loading, empty, and error states

Routing is a minimal hash-based check in `App.jsx` (`#/admin` vs. everything else) rather than a
routing library, since the app only needs two views.

## Testing

```bash
cd backend
npm test
```

Runs Jest unit tests against the request validation middleware (required fields, email/phone
format, company size enum, message length) without needing a live database.

## Docker

`docker-compose.yml` runs three services: `mongo`, `backend` (Express API on `:5000`), and
`frontend` (production Vite build served by nginx on `:5173`).

```bash
docker compose up --build
```

## Deployment

Suggested free-tier path:
- **Frontend:** Vercel or Netlify (`npm run build`, publish `frontend/dist`)
- **Backend:** Render or Railway (point at `backend/`, set `MONGO_URI` and `CLIENT_ORIGIN` env vars)
- **Database:** MongoDB Atlas free cluster

After deploying, update `VITE_API_URL` in the frontend's environment to point at the deployed API
URL, and set the backend's `CLIENT_ORIGIN` to the deployed frontend URL for CORS.
# Orbitly
