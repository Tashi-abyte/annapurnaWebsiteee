from datetime import datetime

from pydantic import BaseModel, EmailStr


class NewsletterSubscribeRequest(BaseModel):
    """What the public footer/blog signup form sends."""
    email: EmailStr
    # Honeypot field, same pattern as InquiryCreate - silently dropped if filled.
    website: str | None = ""


class NewsletterSubscriberOut(BaseModel):
    id: int
    email: EmailStr
    is_active: bool
    subscribed_at: datetime
    unsubscribed_at: datetime | None = None

    class Config:
        from_attributes = True
