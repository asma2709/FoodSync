from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

VENDORS_COLLECTION = "vendors"


def serialize_vendor(doc: dict[str, Any]) -> dict[str, Any]:
    """Convert a MongoDB vendor document into a clean API dictionary."""
    return {
        "id": str(doc["_id"]),
        "owner_user_id": str(doc["owner_user_id"]),
        "store_name": doc["store_name"],
        "owner_name": doc.get("owner_name", ""),
        "description": doc.get("description", ""),
        "cuisine": doc.get("cuisine", "Multi-Sector Culinary"),
        "contact_email": doc.get("contact_email", ""),
        "contact_phone": doc.get("contact_phone", ""),
        "operating_hours": doc.get("operating_hours", "Mon–Sun • 8:00 AM – 9:00 PM"),
        "location": doc.get("location", ""),
        "is_accepting_orders": doc.get("is_accepting_orders", True),
        "approval_status": doc.get("approval_status", "Approved"),
        "rating": float(doc.get("rating", 4.9)),
        "created_at": doc["created_at"],
        "updated_at": doc["updated_at"],
    }


async def ensure_vendor_indexes(db: AsyncDatabase) -> None:
    """Create indexes for the vendors collection."""
    collection = db[VENDORS_COLLECTION]
    await collection.create_index("owner_user_id", unique=True)
    await collection.create_index("store_name")
    await collection.create_index("is_accepting_orders")
