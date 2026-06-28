from pathlib import Path

from fastapi import (
    APIRouter,
    Depends,
    Form,
    HTTPException,
    Request,
    UploadFile,
    File,
    status,
    BackgroundTasks,
)
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from sqlalchemy import desc, asc

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.core.limiter import limiter
from app.models.admin import Admin
from app.models.job_application import JobApplication
from app.models.job_opening import JobOpening
from app.schemas.job_application import JobApplicationOut
from app.schemas.job_opening import JobOpeningCreate, JobOpeningUpdate, JobOpeningOut, JobOpeningPublic
from app.utils.files import save_resume
from app.utils.email import send_job_application_notification

router = APIRouter(tags=["careers"])


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ---------- Public endpoints (no auth) ----------

@router.get("/api/careers/openings", response_model=list[JobOpeningPublic])
def list_open_positions(db: Session = Depends(get_db)):
    """Used by the public Careers page to populate the `jobs` list (replaces the hardcoded empty array)."""
    return (
        db.query(JobOpening)
        .filter(JobOpening.is_active == True)  # noqa: E712
        .order_by(asc(JobOpening.sort_order), asc(JobOpening.id))
        .all()
    )


@router.post("/api/careers/apply", response_model=dict, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
async def submit_application(
    request: Request,
    background_tasks: BackgroundTasks,
    job_title: str = Form(...),
    name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    address: str = Form(...),
    experience: int = Form(...),
    resume: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    resume_path, original_filename = await save_resume(resume)

    application = JobApplication(
        job_title=job_title,
        name=name,
        email=email,
        phone=phone,
        address=address,
        experience_years=experience,
        resume_path=resume_path,
        resume_original_filename=original_filename,
        ip_address=_get_client_ip(request),
    )
    db.add(application)
    db.commit()
    db.refresh(application)

    background_tasks.add_task(
        send_job_application_notification, job_title, name, email, phone, experience
    )

    return {"success": True, "message": "Application received"}


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/careers/applications", response_model=list[JobApplicationOut])
def admin_list_applications(
    db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)
):
    return db.query(JobApplication).order_by(desc(JobApplication.created_at)).all()


@router.get("/api/admin/careers/applications/{application_id}/resume")
def admin_download_resume(
    application_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    application = db.query(JobApplication).filter(JobApplication.id == application_id).first()
    if not application:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Application not found")

    path = Path(application.resume_path)
    if not path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume file is missing")

    return FileResponse(
        path,
        media_type="application/pdf",
        filename=application.resume_original_filename,
    )


# ---------- Admin endpoints: manage job openings ----------

@router.get("/api/admin/careers/openings", response_model=list[JobOpeningOut])
def admin_list_openings(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    return db.query(JobOpening).order_by(asc(JobOpening.sort_order), asc(JobOpening.id)).all()


@router.post("/api/admin/careers/openings", response_model=JobOpeningOut, status_code=status.HTTP_201_CREATED)
def admin_create_opening(
    payload: JobOpeningCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    opening = JobOpening(**payload.model_dump())
    db.add(opening)
    db.commit()
    db.refresh(opening)
    return opening


@router.put("/api/admin/careers/openings/{opening_id}", response_model=JobOpeningOut)
def admin_update_opening(
    opening_id: int,
    payload: JobOpeningUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    opening = db.query(JobOpening).filter(JobOpening.id == opening_id).first()
    if not opening:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job opening not found")

    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(opening, field, value)

    db.commit()
    db.refresh(opening)
    return opening


@router.delete("/api/admin/careers/openings/{opening_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_opening(
    opening_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    opening = db.query(JobOpening).filter(JobOpening.id == opening_id).first()
    if not opening:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job opening not found")
    db.delete(opening)
    db.commit()
    return None
