from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func as sa_func

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.models.blog_post import BlogPost, PostStatus
from app.models.inquiry import Inquiry, InquiryStatus
from app.models.job_application import JobApplication
from app.models.job_opening import JobOpening
from app.models.service import Service
from app.models.project import Project
from app.models.team_member import TeamMember
from app.models.newsletter_subscriber import NewsletterSubscriber

router = APIRouter(prefix="/api/admin/dashboard", tags=["dashboard"])


@router.get("/stats")
def get_stats(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    """
    One-shot summary for the admin dashboard landing page. Pulls real
    counts from every module instead of separate calls per widget, so
    the dashboard loads with a single request.
    """
    thirty_days_ago = datetime.now(timezone.utc) - timedelta(days=30)

    return {
        "blog": {
            "total": db.query(BlogPost).count(),
            "published": db.query(BlogPost).filter(BlogPost.status == PostStatus.published).count(),
            "drafts": db.query(BlogPost).filter(BlogPost.status == PostStatus.draft).count(),
        },
        "inquiries": {
            "total": db.query(Inquiry).count(),
            "new": db.query(Inquiry).filter(Inquiry.status == InquiryStatus.new).count(),
            "in_progress": db.query(Inquiry).filter(Inquiry.status == InquiryStatus.in_progress).count(),
            "last_30_days": db.query(Inquiry).filter(Inquiry.created_at >= thirty_days_ago).count(),
        },
        "applications": {
            "total": db.query(JobApplication).count(),
            "last_30_days": db.query(JobApplication).filter(JobApplication.created_at >= thirty_days_ago).count(),
        },
        "job_openings": {
            "active": db.query(JobOpening).filter(JobOpening.is_active == True).count(),  # noqa: E712
        },
        "services": {
            "total": db.query(Service).count(),
            "published": db.query(Service).filter(Service.is_published == True).count(),  # noqa: E712
        },
        "projects": {
            "total": db.query(Project).count(),
            "published": db.query(Project).filter(Project.is_published == True).count(),  # noqa: E712
        },
        "team": {
            "total": db.query(TeamMember).count(),
        },
        "newsletter": {
            "active_subscribers": db.query(NewsletterSubscriber).filter(NewsletterSubscriber.is_active == True).count(),  # noqa: E712
        },
    }


@router.get("/recent-activity")
def get_recent_activity(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    """
    Lightweight combined feed for a dashboard 'recent activity' widget -
    latest few inquiries and job applications, the things admins most
    need to notice quickly.
    """
    recent_inquiries = (
        db.query(Inquiry).order_by(Inquiry.created_at.desc()).limit(5).all()
    )
    recent_applications = (
        db.query(JobApplication).order_by(JobApplication.created_at.desc()).limit(5).all()
    )

    return {
        "recent_inquiries": [
            {
                "id": i.id,
                "name": i.name,
                "email": i.email,
                "service": i.service,
                "status": i.status,
                "created_at": i.created_at,
            }
            for i in recent_inquiries
        ],
        "recent_applications": [
            {
                "id": a.id,
                "name": a.name,
                "job_title": a.job_title,
                "email": a.email,
                "created_at": a.created_at,
            }
            for a in recent_applications
        ],
    }


@router.get("/analytics/inquiries-over-time")
def inquiries_over_time(
    days: int = 30,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    """
    Daily inquiry counts for the last N days, shaped for a simple line
    chart on an analytics page. Days with zero inquiries are included
    (not skipped) so the chart doesn't show misleading gaps.
    """
    since = datetime.now(timezone.utc) - timedelta(days=days)

    rows = (
        db.query(
            sa_func.date(Inquiry.created_at).label("day"),
            sa_func.count(Inquiry.id).label("count"),
        )
        .filter(Inquiry.created_at >= since)
        .group_by(sa_func.date(Inquiry.created_at))
        .all()
    )
    counts_by_day = {str(row.day): row.count for row in rows}

    series = []
    for i in range(days, -1, -1):
        day = (datetime.now(timezone.utc) - timedelta(days=i)).date()
        series.append({"date": str(day), "count": counts_by_day.get(str(day), 0)})

    return {"series": series}


@router.get("/analytics/inquiries-by-service")
def inquiries_by_service(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    """Breakdown of contact-form inquiries by which service they selected - shaped for a pie/bar chart."""
    rows = (
        db.query(Inquiry.service, sa_func.count(Inquiry.id).label("count"))
        .group_by(Inquiry.service)
        .all()
    )
    return {"breakdown": [{"service": r.service or "General", "count": r.count} for r in rows]}
