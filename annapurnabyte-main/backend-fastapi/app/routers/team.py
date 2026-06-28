from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import asc

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.models.team_member import TeamMember
from app.schemas.team_member import TeamMemberCreate, TeamMemberUpdate, TeamMemberOut

router = APIRouter(tags=["team"])


# ---------- Public endpoint (no auth) ----------

@router.get("/api/team", response_model=list[TeamMemberOut])
def list_published_team(db: Session = Depends(get_db)):
    """Used by a public team/about section to display the team grid."""
    return (
        db.query(TeamMember)
        .filter(TeamMember.is_published == True)  # noqa: E712
        .order_by(asc(TeamMember.sort_order), asc(TeamMember.id))
        .all()
    )


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/team", response_model=list[TeamMemberOut])
def admin_list_team(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    return db.query(TeamMember).order_by(asc(TeamMember.sort_order), asc(TeamMember.id)).all()


@router.get("/api/admin/team/{member_id}", response_model=TeamMemberOut)
def admin_get_team_member(member_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team member not found")
    return member


@router.post("/api/admin/team", response_model=TeamMemberOut, status_code=status.HTTP_201_CREATED)
def admin_create_team_member(
    payload: TeamMemberCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    member = TeamMember(**payload.model_dump())
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.put("/api/admin/team/{member_id}", response_model=TeamMemberOut)
def admin_update_team_member(
    member_id: int,
    payload: TeamMemberUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team member not found")

    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(member, field, value)

    db.commit()
    db.refresh(member)
    return member


@router.delete("/api/admin/team/{member_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_team_member(member_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team member not found")
    db.delete(member)
    db.commit()
    return None
