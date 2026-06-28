# AnnapurnaByte Innovations

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

**Premium IT consultancy born in Nepal, built for the world.**

This repository contains the source code for the AnnapurnaByte Innovations website: a React frontend and a FastAPI + PostgreSQL backend.

> The project previously used a Node.js mail server (`backend/`). That has been replaced by `backend-fastapi/`, which now handles authentication, content management, and email notifications. The `backend/` folder is no longer used and can be ignored or deleted.

## 🚀 Quick Start (Docker)

The easiest way to run everything together.

1. **Configure environment files**
   - Copy `backend-fastapi/.env.example` to `backend-fastapi/.env` and fill in real values (see below).
   - Make sure the frontend has `VITE_API_URL=http://localhost:8000` available (e.g. in a root `.env`).

2. **Start everything**
   ```bash
   docker compose up -d --build
   ```

3. **Bootstrap the first admin account** (one-time, after the backend container is up)
   ```bash
   docker compose exec backend python -m app.create_admin
   ```
   This creates a `super_admin` using `ADMIN_BOOTSTRAP_EMAIL` / `ADMIN_BOOTSTRAP_PASSWORD` from your `.env`.

4. **Access**
   - Frontend: http://localhost:3000 (or 5173 in dev mode)
   - Backend API: http://localhost:8000
   - Interactive API docs (Swagger): http://localhost:8000/docs
   - Admin panel: http://localhost:3000/admin/login

## 🛠 Manual Setup (without Docker)

<details>
<summary>Click to expand</summary>

### Backend

```bash
cd backend-fastapi
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env            # then edit .env with real values

# Create the database tables
alembic revision --autogenerate -m "initial schema"
alembic upgrade head

# Create the first admin login
python -m app.create_admin

# Run the server
uvicorn app.main:app --reload
```

The API is now running at `http://localhost:8000`. Visit `http://localhost:8000/docs` for interactive API docs.

### Frontend

```bash
npm install
# Make sure VITE_API_URL points at the backend, e.g. in a .env file:
# VITE_API_URL=http://localhost:8000
npm run dev
```

</details>

## 🏗 Project Structure

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion — `src/`
- **Backend**: FastAPI, SQLAlchemy, Alembic, PostgreSQL — `backend-fastapi/`
- **Infrastructure**: Docker, Docker Compose

### Backend module layout

```
backend-fastapi/app/
├── core/        # settings, db session, security (JWT/bcrypt), rate limiter, auth dependency
├── models/      # SQLAlchemy tables
├── schemas/     # Pydantic request/response shapes
├── routers/     # API routes, grouped by feature
├── utils/       # file upload validation, email sending
└── main.py      # app setup, CORS, router registration
```

Each feature (blog, services, projects, team, careers, contact, newsletter, dashboard, admin accounts) follows the same pattern: a model, a schema, and a router. To add a new feature, copy the pattern from an existing one (`services.py` is a good simple example).

## 🔑 Environment Configuration (backend)

All backend config lives in `backend-fastapi/.env` — see `backend-fastapi/.env.example` for the full list with comments. Key ones:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/annapurnabyte
JWT_SECRET_KEY=generate_with_openssl_rand_hex_32
ADMIN_BOOTSTRAP_EMAIL=admin@annapurnabyte.com
ADMIN_BOOTSTRAP_PASSWORD=change_this_password
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
FRONTEND_ORIGINS=http://localhost:5173,http://localhost:3000
```

## 👤 Admin Roles

There are two admin roles:

- **`super_admin`** — can do everything, including creating/editing/deactivating other admin accounts (the admin panel UI for this hasn't been built yet — use the API directly via `/docs` for now).
- **`editor`** — can manage content (blog, services, team, projects, careers, inquiries) but cannot manage other admins.

The first admin created via `create_admin.py` is always a `super_admin`.

## 📚 API Reference

Once the backend is running, the full interactive API reference (every endpoint, request/response shape, and a "try it out" button) is at:

**http://localhost:8000/docs**

This replaces the old static `API_DOCS.md`, which described the previous Node.js mail server and is now outdated.

## 🤝 Contributing

1. **Fork** the repository.
2. **Create a Branch**: `git checkout -b feature/amazing-feature`
3. **Commit**: `git commit -m 'Add some amazing feature'`
4. **Push**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**.

### Guidelines
- Ensure code is formatted (Prettier/ESLint for frontend).
- Do not commit secrets (`.env`, credentials).
- Test your changes locally before pushing.

## 📄 License

Matches the proprietary nature of AnnapurnaByte Innovations.
