from datetime import datetime

from pydantic import BaseModel


class JobOpeningBase(BaseModel):
    title: str
    type: str
    description: str | None = None
    is_active: bool = True
    sort_order: int = 0


class JobOpeningCreate(JobOpeningBase):
    pass


class JobOpeningUpdate(BaseModel):
    title: str | None = None
    type: str | None = None
    description: str | None = None
    is_active: bool | None = None
    sort_order: int | None = None


class JobOpeningOut(JobOpeningBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class JobOpeningPublic(BaseModel):
    """What the public Careers page needs - matches the {title, type} shape it already expects."""
    id: int
    title: str
    type: str
    description: str | None = None

    class Config:
        from_attributes = True
