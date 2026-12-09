from enum import Enum
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

USERS_COLLECTION = "users"


class UserRole(str, Enum):
    """Supported FoodSync user roles."""

    CUSTOMER = "customer"
    VENDOR = "vendor"
    ORGANIZATION_ADMIN = "organization_admin"


def serialize_user(doc: dict[str, Any]) -> dict[str, Any]:
    """Convert a MongoDB user document into a safe public dictionary without password hash."""
    return {
        "id": str(doc["_id"]),
        "full_name": doc["full_name"],
        "email": doc["email"],
        "phone": doc.get("phone", ""),
        "role": doc["role"],
        "vendor_name": doc.get("vendor_name"),
        "organization_name": doc.get("organization_name"),
        "is_active": doc.get("is_active", True),
        "created_at": doc["created_at"],
    }


async def ensure_user_indexes(db: AsyncDatabase) -> None:
    """Ensure unique email index exists on the users collection."""
    await db[USERS_COLLECTION].create_index("email", unique=True)
