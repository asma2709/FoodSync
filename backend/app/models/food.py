from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

FOODS_COLLECTION = "foods"


def serialize_food(doc: dict[str, Any]) -> dict[str, Any]:
    """Convert a MongoDB food document into a clean API dictionary."""
    return {
        "id": str(doc["_id"]),
        "vendor_id": str(doc["vendor_id"]),
        "vendor_user_id": str(doc["vendor_user_id"]),
        "vendor_name": doc["vendor_name"],
        "name": doc["name"],
        "description": doc.get("description", ""),
        "price": float(doc["price"]),
        "category": doc["category"],
        "is_veg": bool(doc.get("is_veg", True)),
        "prep_time": doc.get("prep_time", "12 min"),
        "calories": int(doc.get("calories", 450)),
        "protein": doc.get("protein", "24g"),
        "dietary_tags": doc.get("dietary_tags", []),
        "stock_quantity": int(doc.get("stock_quantity", 25)),
        "is_available": bool(doc.get("is_available", True)),
        "image_url": doc.get("image_url", "/images/hero-meals.jpg"),
        "rating": float(doc.get("rating", 4.8)),
        "created_at": doc["created_at"],
        "updated_at": doc["updated_at"],
    }


async def ensure_food_indexes(db: AsyncDatabase) -> None:
    """Create indexes for fast food search, filtering, and vendor menu lookups."""
    collection = db[FOODS_COLLECTION]
    await collection.create_index("vendor_id")
    await collection.create_index("vendor_user_id")
    await collection.create_index("category")
    await collection.create_index("is_available")
    await collection.create_index("is_veg")
    await collection.create_index("price")
