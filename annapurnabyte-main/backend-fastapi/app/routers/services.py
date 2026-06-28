from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import asc
from slugify import slugify

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.models.service import Service
from app.schemas.service import ServiceCreate, ServiceUpdate, ServiceOut

router = APIRouter(tags=["services"])


def _unique_slug(db: Session, base_slug: str, exclude_id: int | None = None) -> str:
    candidate = base_slug
    counter = 2
    while True:
        query = db.query(Service).filter(Service.slug == candidate)
        if exclude_id is not None:
            query = query.filter(Service.id != exclude_id)
        if not query.first():
            return candidate
        candidate = f"{base_slug}-{counter}"
        counter += 1


# ---------- Public endpoints (no auth) ----------

@router.get("/api/services", response_model=list[ServiceOut])
def list_published_services(db: Session = Depends(get_db)):
    """Used by the public /services list page."""
    return (
        db.query(Service)
        .filter(Service.is_published == True)  # noqa: E712
        .order_by(asc(Service.sort_order), asc(Service.id))
        .all()
    )


@router.get("/api/services/{slug}", response_model=ServiceOut)
def get_published_service(slug: str, db: Session = Depends(get_db)):
    """Used by the public /services/:slug detail page."""
    service = db.query(Service).filter(Service.slug == slug, Service.is_published == True).first()  # noqa: E712
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found")
    return service


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/services", response_model=list[ServiceOut])
def admin_list_services(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    """Admin sees everything, unpublished included."""
    return db.query(Service).order_by(asc(Service.sort_order), asc(Service.id)).all()


@router.get("/api/admin/services/{service_id}", response_model=ServiceOut)
def admin_get_service(service_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found")
    return service


@router.post("/api/admin/services", response_model=ServiceOut, status_code=status.HTTP_201_CREATED)
def admin_create_service(
    payload: ServiceCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    base_slug = payload.slug or slugify(payload.title)
    final_slug = _unique_slug(db, base_slug)

    data = payload.model_dump(exclude={"slug"})

    service = Service(**data, slug=final_slug)
    db.add(service)
    db.commit()
    db.refresh(service)
    return service


@router.put("/api/admin/services/{service_id}", response_model=ServiceOut)
def admin_update_service(
    service_id: int,
    payload: ServiceUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found")

    update_data = payload.model_dump(exclude_unset=True)

    if "slug" in update_data and update_data["slug"]:
        update_data["slug"] = _unique_slug(db, update_data["slug"], exclude_id=service.id)

    for field, value in update_data.items():
        setattr(service, field, value)

    db.commit()
    db.refresh(service)
    return service


@router.delete("/api/admin/services/{service_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_service(service_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Service not found")
    db.delete(service)
    db.commit()
    return None
