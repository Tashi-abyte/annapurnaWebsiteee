"""
FastAPI dependency that protects admin-only routes.

Usage in a router:
    @router.get("/blog")
    def list_posts(current_admin: Admin = Depends(get_current_admin)):
        ...

It reads the JWT from the httpOnly cookie (set at login), validates it,
and loads the matching Admin row. Any failure -> 401.
"""
from fastapi import Depends, HTTPException, status, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_token
from app.models.admin import Admin, AdminRole


def get_current_admin(request: Request, db: Session = Depends(get_db)) -> Admin:
    token = request.cookies.get("access_token")
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    payload = decode_token(token)
    if not payload or payload.get("type") != "access":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")

    admin = db.query(Admin).filter(Admin.email == payload.get("sub")).first()
    if not admin or not admin.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin not found")

    return admin


def require_super_admin(current_admin: Admin = Depends(get_current_admin)) -> Admin:
    """Use on routes that manage other admin accounts (create/deactivate/change role)."""
    if current_admin.role != AdminRole.super_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Super admin access required")
    return current_admin
