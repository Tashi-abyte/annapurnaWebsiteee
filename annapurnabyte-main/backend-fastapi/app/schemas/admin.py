from datetime import datetime

from pydantic import BaseModel, EmailStr

from app.models.admin import AdminRole


class AdminCreate(BaseModel):
    """Used by a super_admin to invite a new admin/editor."""
    email: EmailStr
    password: str
    name: str | None = None
    role: AdminRole = AdminRole.editor


class AdminUpdate(BaseModel):
    """All fields optional - only what's sent gets changed."""
    name: str | None = None
    role: AdminRole | None = None
    is_active: bool | None = None
    password: str | None = None  # set to reset the admin's password


class AdminAccountOut(BaseModel):
    id: int
    email: EmailStr
    name: str | None = None
    role: AdminRole
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True
