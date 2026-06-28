from datetime import datetime

from pydantic import BaseModel, EmailStr


class JobApplicationOut(BaseModel):
    """What the admin sees when listing/reviewing applications."""
    id: int
    job_title: str
    name: str
    email: EmailStr
    phone: str
    address: str
    experience_years: int
    resume_original_filename: str
    created_at: datetime

    class Config:
        from_attributes = True
