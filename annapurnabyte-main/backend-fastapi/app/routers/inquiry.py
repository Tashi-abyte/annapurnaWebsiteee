from fastapi import APIRouter, Depends, HTTPException, status, Request, BackgroundTasks
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.limiter import limiter
from app.models.admin import Admin
from app.models.inquiry import Inquiry, InquiryNote, InquiryStatus
from app.schemas.inquiry import (
    InquiryCreate,
    InquiryOut,
    InquiryStatusUpdate,
    InquiryNoteCreate,
    InquiryNoteOut,
)
from app.utils.email import send_auto_reply, send_internal_notification

router = APIRouter(tags=["inquiries"])


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ---------- Public endpoint (no auth, but rate-limited + honeypot) ----------

@router.post("/api/contact", response_model=dict, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
async def submit_inquiry(
    payload: InquiryCreate,
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    # Honeypot check: a hidden form field named "website" that's invisible
    # to real visitors via CSS, but bots filling every input will populate it.
    # We return a fake-success response (not an error) so bots can't tell
    # they were caught and adjust - the request just silently goes nowhere.
    if payload.website:
        return {"success": True, "message": "Message received"}

    inquiry = Inquiry(
        name=payload.name,
        email=payload.email,
        phone=payload.phone,
        service=payload.service,
        message=payload.message,
        status=InquiryStatus.new,
        ip_address=_get_client_ip(request),
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)

    # Emails are sent in the background so the customer's form submission
    # doesn't sit there waiting on SMTP round-trips before getting a response.
    background_tasks.add_task(send_auto_reply, payload.email, payload.name)
    background_tasks.add_task(
        send_internal_notification, payload.name, payload.email, payload.message, payload.service
    )

    return {"success": True, "message": "Message received"}


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/inquiries", response_model=list[InquiryOut])
def admin_list_inquiries(
    status_filter: InquiryStatus | None = None,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    query = db.query(Inquiry)
    if status_filter:
        query = query.filter(Inquiry.status == status_filter)
    return query.order_by(desc(Inquiry.created_at)).all()


@router.get("/api/admin/inquiries/{inquiry_id}", response_model=InquiryOut)
def admin_get_inquiry(
    inquiry_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inquiry not found")
    return inquiry


@router.patch("/api/admin/inquiries/{inquiry_id}/status", response_model=InquiryOut)
def admin_update_inquiry_status(
    inquiry_id: int,
    payload: InquiryStatusUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inquiry not found")
    inquiry.status = payload.status
    db.commit()
    db.refresh(inquiry)
    return inquiry


@router.post("/api/admin/inquiries/{inquiry_id}/notes", response_model=InquiryNoteOut, status_code=status.HTTP_201_CREATED)
def admin_add_note(
    inquiry_id: int,
    payload: InquiryNoteCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inquiry not found")

    note = InquiryNote(inquiry_id=inquiry.id, admin_id=current_admin.id, note=payload.note)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note
