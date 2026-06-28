from datetime import datetime

from pydantic import BaseModel, field_validator
from slugify import slugify


class ProjectFeatureItem(BaseModel):
    title: str
    badge: str | None = None
    description: str
    icon_name: str | None = None


class ProjectBase(BaseModel):
    title: str
    tagline: str | None = None
    overview: str | None = None
    demo_image: str | None = None
    sales_image: str | None = None
    demo_url: str | None = None
    is_new_release: bool = False
    features: list[ProjectFeatureItem] | None = None
    is_published: bool = True
    sort_order: int = 0


class ProjectCreate(ProjectBase):
    slug: str | None = None

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class ProjectUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    tagline: str | None = None
    overview: str | None = None
    demo_image: str | None = None
    sales_image: str | None = None
    demo_url: str | None = None
    is_new_release: bool | None = None
    features: list[ProjectFeatureItem] | None = None
    is_published: bool | None = None
    sort_order: int | None = None

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class ProjectOut(ProjectBase):
    id: int
    slug: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
