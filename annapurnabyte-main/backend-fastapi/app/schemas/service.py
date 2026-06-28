from datetime import datetime

from pydantic import BaseModel, field_validator
from slugify import slugify


class DeliverableItem(BaseModel):
    title: str
    desc: str


class ServiceBase(BaseModel):
    icon_name: str | None = None
    title: str
    subtitle: str | None = None
    short_desc: str | None = None
    overview: str | None = None
    hero_image: str | None = None
    deliverables: list[DeliverableItem] | None = None
    approach: list[DeliverableItem] | None = None
    tech_stack: list[str] | None = None
    industries: list[str] | None = None
    is_published: bool = True
    sort_order: int = 0


class ServiceCreate(ServiceBase):
    slug: str | None = None  # auto-generated from title if not provided

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class ServiceUpdate(BaseModel):
    slug: str | None = None
    icon_name: str | None = None
    title: str | None = None
    subtitle: str | None = None
    short_desc: str | None = None
    overview: str | None = None
    hero_image: str | None = None
    deliverables: list[DeliverableItem] | None = None
    approach: list[DeliverableItem] | None = None
    tech_stack: list[str] | None = None
    industries: list[str] | None = None
    is_published: bool | None = None
    sort_order: int | None = None

    @field_validator("slug")
    @classmethod
    def clean_slug(cls, v: str | None) -> str | None:
        return slugify(v) if v else None


class ServiceOut(ServiceBase):
    id: int
    slug: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
