from sqlalchemy import Column, Integer, String, Text, DateTime, func, Boolean
from sqlalchemy.dialects.postgresql import JSON

from app.core.database import Base


class Service(Base):

    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)

    # URL-friendly identifier used in /services/:slug, e.g. "software-engineering"
    slug = Column(String(255), unique=True, nullable=False, index=True)

    icon_name = Column(String(100), nullable=True)
    title = Column(String(255), nullable=False)
    subtitle = Column(String(500), nullable=True)
    short_desc = Column(Text, nullable=True)
    overview = Column(Text, nullable=True)
    hero_image = Column(String(500), nullable=True)

    # Each: [{ "title": str, "desc": str }]
    deliverables = Column(JSON, nullable=True)
    # Each: [{ "title": str, "desc": str }]
    approach = Column(JSON, nullable=True)
    # Plain list of strings, e.g. ["React", "Node.js", ...]
    tech_stack = Column(JSON, nullable=True)
    # Plain list of strings, e.g. ["FinTech", "Healthcare", ...]
    industries = Column(JSON, nullable=True)

    is_published = Column(Boolean, default=True, nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)  # controls display order on /services

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
