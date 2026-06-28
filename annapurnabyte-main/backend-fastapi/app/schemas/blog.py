from datetime import datetime

from pydantic import BaseModel, field_validator
from slugify import slugify

from app.models.blog_post import PostStatus


class BlogPostBase(BaseModel):
    title: str
    excerpt: str | None = None
    content: str
    cover_image_url: str | None = None
    seo_title: str | None = None
    seo_description: str | None = None
    status: PostStatus = PostStatus.draft


class BlogPostCreate(BlogPostBase):
    slug: str | None = None  # auto-generated from title if not provided

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class BlogPostUpdate(BaseModel):
    title: str | None = None
    slug: str | None = None
    excerpt: str | None = None
    content: str | None = None
    cover_image_url: str | None = None
    seo_title: str | None = None
    seo_description: str | None = None
    status: PostStatus | None = None

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class BlogPostOut(BlogPostBase):
    id: int
    slug: str
    created_at: datetime
    updated_at: datetime
    published_at: datetime | None = None

    class Config:
        from_attributes = True


class BlogPostListItem(BaseModel):
    """Lighter payload for the public /blog list page — skip full content."""
    id: int
    slug: str
    title: str
    excerpt: str | None = None
    cover_image_url: str | None = None
    published_at: datetime | None = None

    class Config:
        from_attributes = True
