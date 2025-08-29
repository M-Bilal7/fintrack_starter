# FinTrack — Personal Finance Management (Django + React + Docker)

A full‑stack sample project that showcases a senior‑level stack aligned with your resume:
**Python (Django, DRF), JWT Auth, React + TypeScript, PostgreSQL, Stripe (stub), Docker, Kubernetes, CI/CD**.

## Features
- User registration & JWT login (Django REST + SimpleJWT)
- Expense CRUD (user‑scoped) with categories, notes, dates
- React + TypeScript dashboard with Axios API client and protected routes
- Stripe subscription flow (server stub you can connect to real keys)
- Docker & docker‑compose for local dev
- K8s manifests (Deployments/Services/Ingress) for cloud deployment
- GitHub Actions CI (lint/test/build placeholders)

## Quick Start (Local with Docker)
```bash
# 1) Create a .env file (see .env.example below)
cp .env.example .env

# 2) Build & run
docker compose up --build

# API docs: http://localhost:8000/api/
# Frontend: http://localhost:5173  (Vite dev server)
```
> If you prefer serving the built frontend via Nginx container, set `FRONTEND_MODE=nginx`
> in `.env` and `docker compose -f docker-compose.nginx.yml up --build`

## Tech
- **Backend:** Django 5, DRF, SimpleJWT, django‑cors‑headers, Stripe SDK
- **DB:** PostgreSQL
- **Frontend:** React 18 + TypeScript + Vite
- **DevOps:** Docker, docker‑compose, Kubernetes YAMLs, GitHub Actions

## Environment
Create `.env` at repo root:
```
POSTGRES_DB=fintrack
POSTGRES_USER=finuser
POSTGRES_PASSWORD=finpass
DATABASE_URL=postgresql://finuser:finpass@db:5432/fintrack

DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=1
ALLOWED_HOSTS=*

CORS_ALLOWED_ORIGINS=http://localhost:5173

STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx

FRONTEND_MODE=vite
```

## Migrations & Superuser
```bash
docker compose exec backend python manage.py migrate
docker compose exec backend python manage.py createsuperuser
```

## API Routes (key)
- `POST /api/auth/register/` — create user
- `POST /api/auth/token/` — JWT obtain (username/password)
- `POST /api/auth/token/refresh/` — refresh
- `GET/POST /api/expenses/` — list/create (auth)
- `PUT/PATCH/DELETE /api/expenses/:id/` — update/delete (auth)
- `POST /api/payments/create-checkout-session/` — Stripe stub

## Deployment (Kubernetes quick note)
Edit values in `k8s/` (images, domains, secrets). Apply:
```bash
kubectl apply -f k8s/
```

## CI (GitHub Actions)
Workflow at `.github/workflows/ci.yml` builds backend & frontend containers,
runs backend tests, and can push to a registry (placeholders included).

---

**License:** MIT — use freely in your GitHub portfolio.
