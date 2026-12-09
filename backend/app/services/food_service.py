from datetime import datetime, timezone
from typing import Optional

from bson import ObjectId
from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.models.food import FOODS_COLLECTION, serialize_food
from app.schemas.food import (
    FoodAvailabilityUpdate,
    FoodItemCreate,
    FoodItemPublic,
    FoodItemUpdate,
)
from app.schemas.user import UserPublic
from app.services.vendor_service import get_or_create_vendor_for_user


async def list_foods(
    db: AsyncDatabase,
    search: Optional[str] = None,
    category: Optional[str] = None,
    is_veg: Optional[bool] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    available_only: bool = True,
    dietary: Optional[str] = None,
    vendor_id: Optional[str] = None,
) -> list[FoodItemPublic]:
    """Browse, search, and filter food items from MongoDB Atlas."""
    query: dict = {}

    if available_only:
        query["is_available"] = True

    if category and category.strip().lower() != "all":
        query["category"] = {"$regex": f"^{category.strip()}$", "$options": "i"}

    if is_veg is not None:
        query["is_veg"] = is_veg

    if min_price is not None or max_price is not None:
        price_filter: dict = {}
        if min_price is not None:
            price_filter["$gte"] = min_price
        if max_price is not None:
            price_filter["$lte"] = max_price
        query["price"] = price_filter

    if dietary and dietary.strip():
        query["dietary_tags"] = {"$regex": dietary.strip(), "$options": "i"}

    if vendor_id and vendor_id.strip():
        query["vendor_id"] = vendor_id.strip()

    if search and search.strip():
        term = search.strip()
        query["$or"] = [
            {"name": {"$regex": term, "$options": "i"}},
            {"description": {"$regex": term, "$options": "i"}},
            {"vendor_name": {"$regex": term, "$options": "i"}},
            {"category": {"$regex": term, "$options": "i"}},
        ]

    cursor = db[FOODS_COLLECTION].find(query).sort("created_at", -1)
    docs = await cursor.to_list(length=200)
    return [FoodItemPublic(**serialize_food(d)) for d in docs]


async def list_vendor_foods(
    db: AsyncDatabase,
    current_user: UserPublic,
    search: Optional[str] = None,
    category: Optional[str] = None,
    is_veg: Optional[bool] = None,
    available_only: Optional[bool] = None,
) -> list[FoodItemPublic]:
    """List menu items owned exclusively by the authenticated vendor."""
    query: dict = {"vendor_user_id": current_user.id}

    if available_only is not None:
        query["is_available"] = available_only

    if category and category.strip().lower() != "all":
        query["category"] = {"$regex": f"^{category.strip()}$", "$options": "i"}

    if is_veg is not None:
        query["is_veg"] = is_veg

    if search and search.strip():
        term = search.strip()
        query["$or"] = [
            {"name": {"$regex": term, "$options": "i"}},
            {"description": {"$regex": term, "$options": "i"}},
        ]

    cursor = db[FOODS_COLLECTION].find(query).sort("created_at", -1)
    docs = await cursor.to_list(length=200)
    return [FoodItemPublic(**serialize_food(d)) for d in docs]


async def get_food_by_id(db: AsyncDatabase, food_id: str) -> FoodItemPublic:
    """Fetch a single food item by MongoDB ObjectId."""
    if not ObjectId.is_valid(food_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid food ID format.",
        )

    doc = await db[FOODS_COLLECTION].find_one({"_id": ObjectId(food_id)})
    if doc is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Food item not found.",
        )
    return FoodItemPublic(**serialize_food(doc))


async def create_food_item(
    db: AsyncDatabase,
    current_user: UserPublic,
    payload: FoodItemCreate,
) -> FoodItemPublic:
    """Create a new food item for the authenticated vendor."""
    vendor_profile = await get_or_create_vendor_for_user(db, current_user)
    now = datetime.now(timezone.utc)

    doc = {
        "vendor_id": vendor_profile.id,
        "vendor_user_id": current_user.id,
        "vendor_name": vendor_profile.store_name,
        "name": payload.name.strip(),
        "description": payload.description.strip(),
        "price": round(float(payload.price), 2),
        "category": payload.category.strip(),
        "is_veg": payload.is_veg,
        "prep_time": payload.prep_time.strip(),
        "calories": payload.calories,
        "protein": payload.protein.strip(),
        "dietary_tags": [t.strip() for t in payload.dietary_tags if t.strip()],
        "stock_quantity": payload.stock_quantity,
        "is_available": payload.is_available and payload.stock_quantity > 0,
        "image_url": payload.image_url.strip() or "/images/hero-meals.jpg",
        "rating": 4.9,
        "created_at": now,
        "updated_at": now,
    }

    result = await db[FOODS_COLLECTION].insert_one(doc)
    doc["_id"] = result.inserted_id
    return FoodItemPublic(**serialize_food(doc))


async def _get_owned_food_doc(
    db: AsyncDatabase,
    food_id: str,
    current_user: UserPublic,
) -> dict:
    """Load a food document and verify the authenticated vendor owns it."""
    if not ObjectId.is_valid(food_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid food ID format.",
        )

    doc = await db[FOODS_COLLECTION].find_one({"_id": ObjectId(food_id)})
    if doc is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Food item not found.",
        )

    if str(doc.get("vendor_user_id")) != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only manage your own menu items.",
        )

    return doc


async def update_food_item(
    db: AsyncDatabase,
    food_id: str,
    current_user: UserPublic,
    payload: FoodItemUpdate,
) -> FoodItemPublic:
    """Update an existing food item owned by the authenticated vendor."""
    doc = await _get_owned_food_doc(db, food_id, current_user)
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        return FoodItemPublic(**serialize_food(doc))

    cleaned: dict = {}
    for key, value in updates.items():
        if isinstance(value, str):
            cleaned[key] = value.strip()
        elif key == "price" and value is not None:
            cleaned[key] = round(float(value), 2)
        elif key == "dietary_tags" and value is not None:
            cleaned[key] = [t.strip() for t in value if t.strip()]
        else:
            cleaned[key] = value

    if "stock_quantity" in cleaned and cleaned["stock_quantity"] == 0:
        cleaned["is_available"] = False

    cleaned["updated_at"] = datetime.now(timezone.utc)

    await db[FOODS_COLLECTION].update_one(
        {"_id": ObjectId(food_id)},
        {"$set": cleaned},
    )
    updated_doc = await db[FOODS_COLLECTION].find_one({"_id": ObjectId(food_id)})
    return FoodItemPublic(**serialize_food(updated_doc))


async def update_food_availability(
    db: AsyncDatabase,
    food_id: str,
    current_user: UserPublic,
    payload: FoodAvailabilityUpdate,
) -> FoodItemPublic:
    """Toggle availability or update inventory stock for a vendor-owned food item."""
    doc = await _get_owned_food_doc(db, food_id, current_user)
    updates: dict = {"updated_at": datetime.now(timezone.utc)}

    if payload.stock_quantity is not None:
        updates["stock_quantity"] = payload.stock_quantity
        if payload.stock_quantity == 0:
            updates["is_available"] = False

    if payload.is_available is not None:
        updates["is_available"] = payload.is_available
    elif payload.stock_quantity is None:
        # Toggle if neither field is explicitly provided
        updates["is_available"] = not bool(doc.get("is_available", True))

    await db[FOODS_COLLECTION].update_one(
        {"_id": ObjectId(food_id)},
        {"$set": updates},
    )
    updated_doc = await db[FOODS_COLLECTION].find_one({"_id": ObjectId(food_id)})
    return FoodItemPublic(**serialize_food(updated_doc))


async def delete_food_item(
    db: AsyncDatabase,
    food_id: str,
    current_user: UserPublic,
) -> dict[str, str]:
    """Delete a food item owned by the authenticated vendor."""
    await _get_owned_food_doc(db, food_id, current_user)
    await db[FOODS_COLLECTION].delete_one({"_id": ObjectId(food_id)})
    return {"message": "Food item deleted successfully.", "id": food_id}


async def get_food_categories(db: AsyncDatabase) -> dict[str, list[str]]:
    """Return available food categories and dietary tags."""
    categories = await db[FOODS_COLLECTION].distinct("category")
    dietary_tags = await db[FOODS_COLLECTION].distinct("dietary_tags")
    return {
        "categories": sorted([c for c in categories if c]),
        "dietary_tags": sorted([t for t in dietary_tags if t]),
    }
