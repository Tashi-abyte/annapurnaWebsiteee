import enum

from sqlalchemy import Column, Integer, String, DateTime, func, Enum, Boolean

from app.core.database import Base


class AdminRole(str, enum.Enum):
    # super_admin can manage other admins (create/deactivate/change roles).
    # editor can manage content (blog, services, team, projects) but not admins.
    super_admin = "super_admin"
    editor = "editor"


class Admin(Base):
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    name = Column(String(255), nullable=True)
    role = Column(Enum(AdminRole), default=AdminRole.editor, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
