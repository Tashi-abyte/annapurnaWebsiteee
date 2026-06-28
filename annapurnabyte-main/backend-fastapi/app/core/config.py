"""
Centralized app settings, loaded from environment variables (.env).
Using pydantic-settings means every value is validated and typed once,
instead of sprinkling os.environ.get() calls all over the codebase.
"""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Database
    database_url: str

    # JWT
    jwt_secret_key: str
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7

    # Admin bootstrap
    admin_bootstrap_email: str
    admin_bootstrap_password: str

    # SMTP
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_user: str
    smtp_pass: str
    smtp_from_name: str = "Annapurna Byte"
    notify_email: str

    # CORS - comma separated list in env, parsed to a list here
    frontend_origins: str = "http://localhost:5173"

    # File uploads (resumes)
    resume_upload_dir: str = "uploads/resumes"
    resume_max_size_mb: int = 5

    # File uploads (images - blog/services/team/project covers)
    media_upload_dir: str = "uploads/media"
    media_max_size_mb: int = 5

    environment: str = "development"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]


settings = Settings()
