from fastapi import APIRouter

from app.core.config import settings
from app.database.connection import check_database_health

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health", summary="Health Check")
async def health_check() -> dict[str, str]:
    """Return backend service status and MongoDB connectivity status."""
    db_status = await check_database_health()
    return {
        "status": "ok",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "database": db_status,
    }
