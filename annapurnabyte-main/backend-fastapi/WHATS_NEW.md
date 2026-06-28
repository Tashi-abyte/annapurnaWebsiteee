# What's new in this backend

This documents everything added on top of the existing FastAPI backend
(which already had working Auth, Blog, Contact, and Careers/Applications).
Nothing in the existing code was removed or changed in behavior, except
where noted.

## New features

| Feature | Endpoints | Notes |
|---|---|---|
| **Services** | `GET /api/services`, `GET /api/services/{slug}`, full admin CRUD under `/api/admin/services` | Mirrors the shape of `src/data/services.tsx` (icon, title, deliverables, tech stack, etc.) so the frontend can switch from the static file to this API with minimal changes. |
| **Projects** | `GET /api/projects`, `GET /api/projects/{slug}`, full admin CRUD under `/api/admin/projects` | Mirrors `src/data/products.tsx`. |
| **Team** | `GET /api/team`, full admin CRUD under `/api/admin/team` | No existing frontend page uses this yet - built ahead of that UI work. |
| **Careers - job openings** | `GET /api/careers/openings` (public), full admin CRUD under `/api/admin/careers/openings` | Replaces the hardcoded empty `jobs` array in `src/pages/Careers.tsx` - matches the `{title, type}` shape already expected there. Job *applications* (resume uploads) already existed and are unchanged. |
| **Newsletter** | `POST /api/newsletter/subscribe`, `POST /api/newsletter/unsubscribe`, admin list/delete under `/api/admin/newsletter/subscribers` | No existing frontend form yet - built ahead of that UI work. Has the same honeypot anti-spam pattern as the contact form. |
| **Media upload** | `POST /api/admin/media/upload` | Generic image upload (jpg/png/gif/webp) for use anywhere a `cover_image_url`-style field exists (blog, services, team, projects). Validates actual file bytes, not just the extension - same approach as the existing resume upload. Files are served back out at `/uploads/media/<filename>`. |
| **Dashboard / Analytics** | `GET /api/admin/dashboard/stats`, `/recent-activity`, `/analytics/inquiries-over-time`, `/analytics/inquiries-by-service` | All real counts pulled from the actual database - no fake/mock numbers. |
| **Roles & Permissions** | `Admin.role` (`super_admin` / `editor`), `Admin.is_active`. Admin management under `/api/admin/admins` (super_admin only) | The first bootstrapped admin (`create_admin.py`) is always `super_admin`. Existing admin accounts created before this change will need a role set manually (see Migration notes below). |

## Changed (non-breaking)

- `AdminOut` (returned by login/me) now also includes `role` and `is_active`. Existing frontend code that only reads `id`/`email`/`name` is unaffected.
- `get_current_admin` now also checks `is_active` - a deactivated admin's existing cookies stop working immediately.
- `create_admin.py` now sets the bootstrapped admin's role to `super_admin` explicitly.

## Migration notes

No migrations were pre-generated (the `alembic/versions/` folder was already empty when this work started, meaning the database hadn't been created yet). Run:

```bash
cd backend-fastapi
alembic revision --autogenerate -m "initial schema"
alembic upgrade head
python -m app.create_admin
```

If you've already applied an earlier migration against a real database
(i.e. you already have an `admins` table without `role`/`is_active`
columns), generate a follow-up migration instead:

```bash
alembic revision --autogenerate -m "add roles and new feature tables"
alembic upgrade head
```

Any admin rows that existed before this change will get `role = editor`
and `is_active = true` by default (the model's defaults). If you want
your existing admin to be a `super_admin`, update it directly once:

```sql
UPDATE admins SET role = 'super_admin' WHERE email = 'your@email.com';
```

## Frontend notes (not touched, but relevant)

The frontend was intentionally left unchanged per your request. To
actually use the new endpoints from the UI, the following frontend
work is still needed later:

- Replace `src/data/services.tsx` usage with a fetch to `/api/services`.
- Replace `src/data/products.tsx` usage with a fetch to `/api/projects`.
- Replace the empty `jobs` array in `src/pages/Careers.tsx` with a fetch to `/api/careers/openings`.
- Add admin pages for Services/Projects/Team/Job Openings/Newsletter/Dashboard (none exist yet - only Blog, Inquiries, and Applications have admin pages currently).
- Add a newsletter signup form somewhere public (footer is the usual spot).
- Optionally: replace the blog editor's plain "Cover image URL" text field with an upload button that calls `POST /api/admin/media/upload` and fills the field with the returned `url`.

None of this is required for the backend to run - these are just the
follow-up UI changes needed to make the new backend features visible
and usable on the actual website.
