
from app.core.database import SessionLocal, engine, Base
from app.core.config import settings
from app.core.security import hash_password
from app.models.admin import Admin, AdminRole
import app.models  # noqa: F401 - ensures all models are registered before create_all


def main():
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        existing = db.query(Admin).filter(Admin.email == settings.admin_bootstrap_email).first()
        if existing:
            print(f"Admin '{settings.admin_bootstrap_email}' already exists. Skipping.")
            return

        admin = Admin(
            email=settings.admin_bootstrap_email,
            hashed_password=hash_password(settings.admin_bootstrap_password),
            name="Admin",
            role=AdminRole.super_admin,
        )
        db.add(admin)
        db.commit()
        print(f" Created super admin account: {settings.admin_bootstrap_email}")
    finally:
        db.close()


if __name__ == "__main__":
    main()
