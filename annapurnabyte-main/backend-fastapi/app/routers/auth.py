from fastapi import APIRouter, Depends, HTTPException, status, Response, Request
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.security import verify_password, create_access_token, create_refresh_token, decode_token
from app.models.admin import Admin
from app.schemas.auth import LoginRequest, AdminOut

router = APIRouter(prefix="/api/admin/auth", tags=["auth"])

COOKIE_KWARGS = dict(
    httponly=True,
    secure=settings.environment == "production",  # requires HTTPS in prod
    samesite="lax",
)


@router.post("/login", response_model=AdminOut)
def login(payload: LoginRequest, response: Response, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == payload.email).first()
    if not admin or not verify_password(payload.password, admin.hashed_password):
        # Same error for "no such user" and "wrong password" -
        # don't leak which one it was.
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    access_token = create_access_token(admin.email)
    refresh_token = create_refresh_token(admin.email)

    response.set_cookie(
        "access_token", access_token,
        max_age=settings.access_token_expire_minutes * 60,
        **COOKIE_KWARGS,
    )
    response.set_cookie(
        "refresh_token", refresh_token,
        max_age=settings.refresh_token_expire_days * 24 * 60 * 60,
        **COOKIE_KWARGS,
    )

    return admin


@router.post("/refresh")
def refresh(request: Request, response: Response, db: Session = Depends(get_db)):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="No refresh token")

    payload = decode_token(token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired refresh token")

    admin = db.query(Admin).filter(Admin.email == payload.get("sub")).first()
    if not admin:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin not found")

    new_access_token = create_access_token(admin.email)
    response.set_cookie(
        "access_token", new_access_token,
        max_age=settings.access_token_expire_minutes * 60,
        **COOKIE_KWARGS,
    )
    return {"success": True}


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("access_token")
    response.delete_cookie("refresh_token")
    return {"success": True}


@router.get("/me", response_model=AdminOut)
def me(current_admin: Admin = Depends(get_current_admin)):
    return current_admin
