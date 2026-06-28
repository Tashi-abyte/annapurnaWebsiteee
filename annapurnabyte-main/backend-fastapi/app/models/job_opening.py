from sqlalchemy import Column, Integer, String, Text, DateTime, func, Boolean

from app.core.database import Base


class JobOpening(Base):
    """
    Open positions shown on the public Careers page. Replaces the
    hardcoded empty `jobs` array in src/pages/Careers.tsx, which already
    expects exactly this shape: { title, type }.

    Not to be confused with JobApplication, which stores a candidate's
    submitted application against a job_title string.
    """
    __tablename__ = "job_openings"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(255), nullable=False)
    # Free-form, matches the commented example in Careers.tsx,
    # e.g. "Birgunj • Full-time" or "Remote • Contract"
    type = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)

    is_active = Column(Boolean, default=True, nullable=False)  # unpublish without deleting history
    sort_order = Column(Integer, default=0, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
