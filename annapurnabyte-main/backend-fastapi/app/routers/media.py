from fastapi import APIRouter, Depends, UploadFile, File

from app.core.deps import get_current_admin
from app.models.admin import Admin
from app.utils.files import save_image

router = APIRouter(prefix="/api/admin/media", tags=["media"])


@router.post("/upload")
async def upload_image(
    file: UploadFile = File(...),
    current_admin: Admin = Depends(get_current_admin),
):
    """
    Generic image upload used by the admin panel (blog cover, team
    photo, service icon, project image, etc). Returns a URL the admin
    UI can drop straight into a cover_image_url-style field.
    """
    url = await save_image(file)
    return {"url": url}
