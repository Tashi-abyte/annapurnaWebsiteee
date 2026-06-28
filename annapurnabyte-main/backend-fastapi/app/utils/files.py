"""
File upload handling: resumes (careers form) and images (blog/services/
team/projects cover images, used from the admin panel).

Two things matter for both:
1. Trust the file's actual bytes, not its filename or declared
   content-type - both are trivial for a client to fake. We check a
   magic number at the start of the file.
2. Never use the client-supplied filename to build a path on disk.
   Sanitize it for display only; the stored filename is always a
   generated UUID, so there's no path-traversal or overwrite risk.
"""
import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile, status

from app.core.config import settings

PDF_MAGIC = b"%PDF-"

# (magic bytes, file extension) - checked in order, first match wins.
IMAGE_SIGNATURES: list[tuple[bytes, str]] = [
    (b"\xff\xd8\xff", "jpg"),                  # JPEG
    (b"\x89PNG\r\n\x1a\n", "png"),              # PNG
    (b"GIF87a", "gif"),
    (b"GIF89a", "gif"),
    (b"RIFF", "webp"),                          # WEBP (RIFF....WEBP container)
]


async def save_resume(upload: UploadFile) -> tuple[str, str]:
    """
    Validates and saves an uploaded resume PDF.
    Returns (stored_relative_path, original_filename).
    Raises HTTPException(400) if the file isn't actually a PDF or is too large.
    """
    max_bytes = settings.resume_max_size_mb * 1024 * 1024

    contents = await upload.read()

    if len(contents) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Resume must be under {settings.resume_max_size_mb}MB.",
        )

    if not contents.startswith(PDF_MAGIC):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume must be a valid PDF file.",
        )

    upload_dir = Path(settings.resume_upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)

    stored_filename = f"{uuid.uuid4().hex}.pdf"
    file_path = upload_dir / stored_filename
    file_path.write_bytes(contents)

    original_filename = upload.filename or "resume.pdf"
    return str(file_path), original_filename


def _detect_image_extension(contents: bytes) -> str | None:
    for magic, ext in IMAGE_SIGNATURES:
        if contents.startswith(magic):
            return ext
    return None


async def save_image(upload: UploadFile) -> str:
    """
    Validates and saves an uploaded image (jpg/png/gif/webp).
    Returns the public-facing path, e.g. "/uploads/media/<uuid>.jpg",
    which the frontend can use directly as a cover_image_url.
    Raises HTTPException(400) if the file isn't a recognized image type
    or is too large.
    """
    max_bytes = settings.media_max_size_mb * 1024 * 1024

    contents = await upload.read()

    if len(contents) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Image must be under {settings.media_max_size_mb}MB.",
        )

    ext = _detect_image_extension(contents)
    if ext is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be a valid image (jpg, png, gif, or webp).",
        )

    upload_dir = Path(settings.media_upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)

    stored_filename = f"{uuid.uuid4().hex}.{ext}"
    file_path = upload_dir / stored_filename
    file_path.write_bytes(contents)

    # Public URL path - main.py mounts media_upload_dir at this prefix via StaticFiles.
    return f"/uploads/media/{stored_filename}"
