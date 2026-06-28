from sqlalchemy import Column, Integer, String, Text, DateTime, func, Boolean
from sqlalchemy.dialects.postgresql import JSON

from app.core.database import Base


class TeamMember(Base):
   
    __tablename__ = "team_members"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(255), nullable=False)
    role_title = Column(String(255), nullable=True)  # e.g. "Lead Engineer" - avoid clashing with Admin.role
    bio = Column(Text, nullable=True)
    photo_url = Column(String(500), nullable=True)

    # { "linkedin": str, "github": str, "twitter": str, ... } - free-form, optional
    social_links = Column(JSON, nullable=True)

    is_published = Column(Boolean, default=True, nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
