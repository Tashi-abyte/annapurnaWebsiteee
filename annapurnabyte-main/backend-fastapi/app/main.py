from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi.errors import RateLimitExceeded
from slowapi import _rate_limit_exceeded_handler

from app.core.config import settings
from app.core.limiter import limiter
from app.routers import (
    auth,
    blog,
    inquiry,
    careers,
    services,
    projects,
    team,
    newsletter,
    media,
    dashboard,
    admin_accounts,
)

app = FastAPI(title="Annapurna Byte API")

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,  # required so the browser sends/receives the auth cookies
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

# StaticFiles raises at startup if the directory doesn't exist yet - on a
# fresh clone, nothing has been uploaded, so create it up front.
Path(settings.media_upload_dir).mkdir(parents=True, exist_ok=True)

# Serves uploaded images (blog covers, team photos, etc) back out at
# /uploads/media/<filename> - matches the path returned by save_image().
app.mount("/uploads/media", StaticFiles(directory=settings.media_upload_dir), name="media")

app.include_router(auth.router)
app.include_router(blog.router)
app.include_router(inquiry.router)
app.include_router(careers.router)
app.include_router(services.router)
app.include_router(projects.router)
app.include_router(team.router)
app.include_router(newsletter.router)
app.include_router(media.router)
app.include_router(dashboard.router)
app.include_router(admin_accounts.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
