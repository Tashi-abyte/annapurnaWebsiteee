from sqlalchemy import Column, Integer, String, Text, DateTime, func, Boolean
from sqlalchemy.dialects.postgresql import JSON

from app.core.database import Base


class Project(Base):
    """
    Mirrors src/data/products.tsx (the Portfolio/ProductDetail pages).
    features icons are stored as lucide-react icon name strings, same
    approach as Service.icon_name.
    """
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    slug = Column(String(255), unique=True, nullable=False, index=True)

    title = Column(String(255), nullable=False)
    tagline = Column(Text, nullable=True)
    overview = Column(Text, nullable=True)
    demo_image = Column(String(500), nullable=True)
    sales_image = Column(String(500), nullable=True)
    demo_url = Column(String(500), nullable=True)
    is_new_release = Column(Boolean, default=False, nullable=False)

    # Each: [{ "title": str, "badge": str|null, "description": str, "icon_name": str }]
    features = Column(JSON, nullable=True)

    is_published = Column(Boolean, default=True, nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
