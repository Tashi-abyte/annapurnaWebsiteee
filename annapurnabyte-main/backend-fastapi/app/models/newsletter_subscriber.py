from sqlalchemy import Column, Integer, String, DateTime, func, Boolean

from app.core.database import Base


class NewsletterSubscriber(Base):
    """
    Email capture for a future newsletter signup form (footer, blog
    page, etc). No frontend form exists for this yet - this is built
    ahead of that UI work, same as TeamMember.
    """
    __tablename__ = "newsletter_subscribers"

    id = Column(Integer, primary_key=True, index=True)

    email = Column(String(255), unique=True, nullable=False, index=True)
    is_active = Column(Boolean, default=True, nullable=False)  # False = unsubscribed, kept for record-keeping
    ip_address = Column(String(64), nullable=True)

    subscribed_at = Column(DateTime(timezone=True), server_default=func.now())
    unsubscribed_at = Column(DateTime(timezone=True), nullable=True)
