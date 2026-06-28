from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from slugify import slugify

from app.core.database import get_db
from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.models.blog_post import BlogPost, PostStatus
from app.schemas.blog import BlogPostCreate, BlogPostUpdate, BlogPostOut, BlogPostListItem

router = APIRouter(tags=["blog"])


# ---------- Public endpoints (no auth) ----------

@router.get("/api/blog", response_model=list[BlogPostListItem])
def list_published_posts(db: Session = Depends(get_db)):
    """Used by the public /blog list page. Only published posts, newest first."""
    return (
        db.query(BlogPost)
        .filter(BlogPost.status == PostStatus.published)
        .order_by(desc(BlogPost.published_at))
        .all()
    )


@router.get("/api/blog/{slug}", response_model=BlogPostOut)
def get_published_post(slug: str, db: Session = Depends(get_db)):
    """Used by the public /blog/:slug detail page."""
    post = (
        db.query(BlogPost)
        .filter(BlogPost.slug == slug, BlogPost.status == PostStatus.published)
        .first()
    )
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    return post


# ---------- Admin endpoints (auth required) ----------

@router.get("/api/admin/blog", response_model=list[BlogPostOut])
def admin_list_posts(db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    """Admin sees everything, drafts included, regardless of status."""
    return db.query(BlogPost).order_by(desc(BlogPost.created_at)).all()


@router.get("/api/admin/blog/{post_id}", response_model=BlogPostOut)
def admin_get_post(post_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    return post


def _unique_slug(db: Session, base_slug: str, exclude_id: int | None = None) -> str:
    """Append -2, -3, etc. if the slug is already taken."""
    candidate = base_slug
    counter = 2
    while True:
        query = db.query(BlogPost).filter(BlogPost.slug == candidate)
        if exclude_id is not None:
            query = query.filter(BlogPost.id != exclude_id)
        if not query.first():
            return candidate
        candidate = f"{base_slug}-{counter}"
        counter += 1


@router.post("/api/admin/blog", response_model=BlogPostOut, status_code=status.HTTP_201_CREATED)
def admin_create_post(
    payload: BlogPostCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    base_slug = payload.slug or slugify(payload.title)
    final_slug = _unique_slug(db, base_slug)

    post = BlogPost(
        **payload.model_dump(exclude={"slug"}),
        slug=final_slug,
        author_id=current_admin.id,
        published_at=datetime.now(timezone.utc) if payload.status == PostStatus.published else None,
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return post


@router.put("/api/admin/blog/{post_id}", response_model=BlogPostOut)
def admin_update_post(
    post_id: int,
    payload: BlogPostUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")

    update_data = payload.model_dump(exclude_unset=True)

    if "slug" in update_data and update_data["slug"]:
        update_data["slug"] = _unique_slug(db, update_data["slug"], exclude_id=post.id)

    # If the post is transitioning into "published" for the first time, stamp published_at.
    was_published = post.status == PostStatus.published
    becoming_published = update_data.get("status") == PostStatus.published
    if becoming_published and not was_published:
        post.published_at = datetime.now(timezone.utc)

    for field, value in update_data.items():
        setattr(post, field, value)

    db.commit()
    db.refresh(post)
    return post


@router.delete("/api/admin/blog/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_post(post_id: int, db: Session = Depends(get_db), current_admin: Admin = Depends(get_current_admin)):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    db.delete(post)
    db.commit()
    return None
