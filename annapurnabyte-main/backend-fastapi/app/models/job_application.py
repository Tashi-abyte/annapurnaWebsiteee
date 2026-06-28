from sqlalchemy import Column, Integer, String, Text, DateTime, func

from app.core.database import Base


class JobApplication(Base):
    """
    A submission from the Careers page application form. Resumes are
    stored on disk (not in the DB) - this row just points at the file.
    """
    __tablename__ = "job_applications"

    id = Column(Integer, primary_key=True, index=True)

    job_title = Column(String(255), nullable=False)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(50), nullable=False)
    address = Column(Text, nullable=False)
    experience_years = Column(Integer, nullable=False)

    # Path relative to the configured upload directory, not an absolute
    # filesystem path - keeps this portable across environments.
    resume_path = Column(String(500), nullable=False)
    resume_original_filename = Column(String(255), nullable=False)

    ip_address = Column(String(64), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
