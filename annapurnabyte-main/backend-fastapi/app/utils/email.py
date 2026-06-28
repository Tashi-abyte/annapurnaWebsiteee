"""
Email sending via fastapi-mail. Two kinds of emails go out per inquiry:

1. Auto-reply to the customer ("we received your message")
2. Internal notification to the team inbox, so you don't have to keep
   checking the admin panel constantly.

Both are fire-and-forget from the route's perspective — failures are
logged but never block saving the inquiry to the DB; losing an email
is recoverable, losing the inquiry record isn't.
"""
import html
import logging

from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType

from app.core.config import settings

logger = logging.getLogger(__name__)

conf = ConnectionConfig(
    MAIL_USERNAME=settings.smtp_user,
    MAIL_PASSWORD=settings.smtp_pass,
    MAIL_FROM=settings.smtp_user,
    MAIL_FROM_NAME=settings.smtp_from_name,
    MAIL_PORT=settings.smtp_port,
    MAIL_SERVER=settings.smtp_host,
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True,
)

fm = FastMail(conf)


async def send_auto_reply(to_email: str, name: str) -> None:
    safe_name = html.escape(name)
    message = MessageSchema(
        subject="We received your message — Annapurna Byte",
        recipients=[to_email],
        body=f"""
        <p>Hi {safe_name},</p>
        <p>Thanks for reaching out to Annapurna Byte! We've received your message
        and a member of our team will get back to you shortly.</p>
        <p>We typically reply within 1-2 business days.</p>
        <p>Best,<br/>Annapurna Byte Team</p>
        """,
        subtype=MessageType.html,
    )
    try:
        await fm.send_message(message)
    except Exception:
        logger.exception("Failed to send auto-reply email to %s", to_email)


async def send_job_application_notification(
    job_title: str, name: str, email: str, phone: str, experience_years: int
) -> None:
    safe_job_title = html.escape(job_title)
    safe_name = html.escape(name)
    safe_email = html.escape(email)
    safe_phone = html.escape(phone)
    message = MessageSchema(
        subject=f"New Job Application: {job_title} - {name}",
        recipients=[settings.notify_email],
        body=f"""
        <p><strong>Position:</strong> {safe_job_title}</p>
        <p><strong>Name:</strong> {safe_name}</p>
        <p><strong>Email:</strong> {safe_email}</p>
        <p><strong>Phone:</strong> {safe_phone}</p>
        <p><strong>Experience:</strong> {experience_years} years</p>
        <p>Resume is attached in the admin panel under Job Applications.</p>
        """,
        subtype=MessageType.html,
    )
    try:
        await fm.send_message(message)
    except Exception:
        logger.exception("Failed to send job application notification for %s", email)


async def send_internal_notification(name: str, email: str, message_body: str, service: str | None) -> None:
    safe_name = html.escape(name)
    safe_email = html.escape(email)
    safe_service = html.escape(service) if service else "N/A"
    safe_message = html.escape(message_body).replace("\n", "<br/>")
    message = MessageSchema(
        subject=f"New Inquiry: {service or 'General'} - {name}",
        recipients=[settings.notify_email],
        body=f"""
        <p><strong>Name:</strong> {safe_name}</p>
        <p><strong>Email:</strong> {safe_email}</p>
        <p><strong>Service:</strong> {safe_service}</p>
        <p><strong>Message:</strong></p>
        <p>{safe_message}</p>
        """,
        subtype=MessageType.html,
    )
    try:
        await fm.send_message(message)
    except Exception:
        logger.exception("Failed to send internal notification for inquiry from %s", email)
