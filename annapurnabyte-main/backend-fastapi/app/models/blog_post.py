import enum

from sqlalchemy import Column, Integer, String, Text, DateTime, func, Enum, ForeignKey
from sqlalchemy.orm import relationship

from app.core.database import Base


class PostStatus(str, enum.Enum):
    draft = "draft"
    published = "published"


class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, index=True)

    # URL-friendly identifier, e.g. "how-we-built-our-website" -> /blog/how-we-built-our-website
    slug = Column(String(255), unique=True, nullable=False, index=True)

    title = Column(String(255), nullable=False)
    excerpt = Column(String(500), nullable=True)  # short teaser shown on the blog list page
    content = Column(Text, nullable=False)        # full post body (markdown or HTML, see notes below)
    cover_image_url = Column(String(500), nullable=True)

    # SEO fields - rendered into <title> / <meta name="description"> on the blog detail page
    seo_title = Column(String(255), nullable=True)
    seo_description = Column(String(500), nullable=True)

    status = Column(Enum(PostStatus), default=PostStatus.draft, nullable=False)

    author_id = Column(Integer, ForeignKey("admins.id"), nullable=True)
    author = relationship("Admin")

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    published_at = Column(DateTime(timezone=True), nullable=True)
