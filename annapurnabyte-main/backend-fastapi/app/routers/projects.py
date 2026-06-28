from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import asc
from slugify import slugify

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate, ProjectOut

router = APIRouter(tags=["projects"])


def _unique_slug(db: Session, base_slug: str, exclude_id: int | None = None) -> str:
    candidate = base_slug
    counter = 2
    while True:
        query = db.query(Project).filter(Project.slug == candidate)
        if exclude_id is not None:
            query = query.filter(Project.id != exclude_id)
        if not query.first():
            return candidate
        candidate = f"{base_slug}-{counter}"
        counter += 1


# ---------- Public endpoints (no auth) ----------

@router.get("/api/projects", response_model=list[ProjectOut])
def list_published_projects(db: Session = Depends(get_db)):
    """Used by the public /portfolio list page."""
    return (
        db.query(Project)
        .filter(Project.is_published == True)  # noqa: E712
        .order_by(asc(Project.sort_order), asc(Project.id))
        .all()
    )


@router.get("/api/projects/{slug}", response_model=ProjectOut)
def get_published_project(slug: str, db: Session = Depends(get_db)):
    """Used by the public /portfolio/:slug detail page."""
    project = db.query(Project).filter(Project.slug == slug, Project.is_published == True).first()  # noqa: E712
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return project


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/projects", response_model=list[ProjectOut])
def admin_list_projects(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    return db.query(Project).order_by(asc(Project.sort_order), asc(Project.id)).all()


@router.get("/api/admin/projects/{project_id}", response_model=ProjectOut)
def admin_get_project(project_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return project


@router.post("/api/admin/projects", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def admin_create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    base_slug = payload.slug or slugify(payload.title)
    final_slug = _unique_slug(db, base_slug)

    project = Project(**payload.model_dump(exclude={"slug"}), slug=final_slug)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.put("/api/admin/projects/{project_id}", response_model=ProjectOut)
def admin_update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")

    update_data = payload.model_dump(exclude_unset=True)

    if "slug" in update_data and update_data["slug"]:
        update_data["slug"] = _unique_slug(db, update_data["slug"], exclude_id=project.id)

    for field, value in update_data.items():
        setattr(project, field, value)

    db.commit()
    db.refresh(project)
    return project


@router.delete("/api/admin/projects/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_project(project_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    db.delete(project)
    db.commit()
    return None
