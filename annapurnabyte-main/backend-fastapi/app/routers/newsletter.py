from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.limiter import limiter
from app.models.admin import Admin
from app.models.newsletter_subscriber import NewsletterSubscriber
from app.schemas.newsletter import NewsletterSubscribeRequest, NewsletterSubscriberOut

router = APIRouter(tags=["newsletter"])


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ---------- Public endpoint (no auth, rate-limited, honeypot) ----------

@router.post("/api/newsletter/subscribe", response_model=dict, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
async def subscribe(
    payload: NewsletterSubscribeRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    if payload.website:
        # Honeypot tripped - fake success, same pattern as the contact form.
        return {"success": True, "message": "Subscribed"}

    existing = db.query(NewsletterSubscriber).filter(NewsletterSubscriber.email == payload.email).first()
    if existing:
        if not existing.is_active:
            existing.is_active = True
            existing.unsubscribed_at = None
            db.commit()
        return {"success": True, "message": "Subscribed"}

    subscriber = NewsletterSubscriber(email=payload.email, ip_address=_get_client_ip(request))
    db.add(subscriber)
    db.commit()
    return {"success": True, "message": "Subscribed"}


@router.post("/api/newsletter/unsubscribe", response_model=dict)
async def unsubscribe(payload: NewsletterSubscribeRequest, db: Session = Depends(get_db)):
    """A simple email-based unsubscribe - call from an unsubscribe link/page."""
    subscriber = db.query(NewsletterSubscriber).filter(NewsletterSubscriber.email == payload.email).first()
    if subscriber and subscriber.is_active:
        subscriber.is_active = False
        subscriber.unsubscribed_at = datetime.now(timezone.utc)
        db.commit()
    # Always return success - don't leak whether an email was subscribed.
    return {"success": True, "message": "Unsubscribed"}


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/newsletter/subscribers", response_model=list[NewsletterSubscriberOut])
def admin_list_subscribers(
    active_only: bool = True,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    query = db.query(NewsletterSubscriber)
    if active_only:
        query = query.filter(NewsletterSubscriber.is_active == True)  # noqa: E712
    return query.order_by(desc(NewsletterSubscriber.subscribed_at)).all()


@router.delete("/api/admin/newsletter/subscribers/{subscriber_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_subscriber(
    subscriber_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    subscriber = db.query(NewsletterSubscriber).filter(NewsletterSubscriber.id == subscriber_id).first()
    if not subscriber:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Subscriber not found")
    db.delete(subscriber)
    db.commit()
    return None
