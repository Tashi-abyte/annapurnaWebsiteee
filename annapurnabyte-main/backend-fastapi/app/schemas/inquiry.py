from datetime import datetime

from pydantic import BaseModel, EmailStr

from app.models.inquiry import InquiryStatus


class InquiryCreate(BaseModel):
    """What the public contact form sends."""
    name: str
    email: EmailStr
    phone: str | None = None
    service: str | None = None
    message: str
    # Honeypot field: real users never see/fill this (hidden via CSS).
    # Bots that auto-fill every input on the page will fill it, and we
    # silently reject the submission. Keeping it optional + defaulting
    # to empty string means legitimate requests are unaffected.
    website: str | None = ""


class InquiryStatusUpdate(BaseModel):
    status: InquiryStatus


class InquiryNoteCreate(BaseModel):
    note: str


class InquiryNoteOut(BaseModel):
    id: int
    note: str
    created_at: datetime
    admin_id: int | None = None

    class Config:
        from_attributes = True


class InquiryOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str | None = None
    service: str | None = None
    message: str
    status: InquiryStatus
    created_at: datetime
    updated_at: datetime
    notes: list[InquiryNoteOut] = []

    class Config:
        from_attributes = True
