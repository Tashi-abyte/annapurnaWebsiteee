from pydantic import BaseModel, EmailStr

from app.models.admin import AdminRole


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AdminOut(BaseModel):
    id: int
    email: EmailStr
    name: str | None = None
    role: AdminRole
    is_active: bool

    class Config:
        from_attributes = True
