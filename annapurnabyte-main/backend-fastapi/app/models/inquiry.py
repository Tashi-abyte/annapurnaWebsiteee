import enum

from sqlalchemy import Column, Integer, String, Text, DateTime, func, Enum, ForeignKey
from sqlalchemy.orm import relationship

from app.core.database import Base


class InquiryStatus(str, enum.Enum):
    new = "new"
    in_progress = "in_progress"
    replied = "replied"
    closed = "closed"


class Inquiry(Base):
    """
    Every contact-form submission lands here. This is what powers the
    admin inbox — replacing the old setup where inquiries only existed
    as emails in someone's personal Gmail.
    """
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(50), nullable=True)
    service = Column(String(255), nullable=True)
    message = Column(Text, nullable=False)

    status = Column(Enum(InquiryStatus), default=InquiryStatus.new, nullable=False, index=True)

    ip_address = Column(String(64), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    notes = relationship("InquiryNote", back_populates="inquiry", cascade="all, delete-orphan")


class InquiryNote(Base):
    """
    Internal notes admin can leave on an inquiry (not visible to the
    customer) e.g. "Called them, waiting on budget confirmation."
    """
    __tablename__ = "inquiry_notes"

    id = Column(Integer, primary_key=True, index=True)
    inquiry_id = Column(Integer, ForeignKey("inquiries.id"), nullable=False)
    admin_id = Column(Integer, ForeignKey("admins.id"), nullable=True)
    note = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    inquiry = relationship("Inquiry", back_populates="notes")
    admin = relationship("Admin")
