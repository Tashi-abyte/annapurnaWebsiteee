from datetime import datetime

from pydantic import BaseModel


class TeamMemberBase(BaseModel):
    name: str
    role_title: str | None = None
    bio: str | None = None
    photo_url: str | None = None
    social_links: dict[str, str] | None = None
    is_published: bool = True
    sort_order: int = 0


class TeamMemberCreate(TeamMemberBase):
    pass


class TeamMemberUpdate(BaseModel):
    name: str | None = None
    role_title: str | None = None
    bio: str | None = None
    photo_url: str | None = None
    social_links: dict[str, str] | None = None
    is_published: bool | None = None
    sort_order: int | None = None


class TeamMemberOut(TeamMemberBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
