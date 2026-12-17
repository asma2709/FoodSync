from datetime import datetime, timezone
from typing import Optional

from bson import ObjectId
from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.models.food import FOODS_COLLECTION
from app.models.vendor import VENDORS_COLLECTION, serialize_vendor
from app.schemas.user import UserPublic
from app.schemas.vendor import (
    VendorProfileCreate,
    VendorProfilePublic,
    VendorProfileUpdate,
)


async def get_or_create_vendor_for_user(
    db: AsyncDatabase,
    current_user: UserPublic,
) -> VendorProfilePublic:
    """Fetch the vendor profile for the logged-in vendor, creating a default one if missing."""
    vendors = db[VENDORS_COLLECTION]
    existing = await vendors.find_one({"owner_user_id": current_user.id})
    if existing is not None:
        return VendorProfilePublic(**serialize_vendor(existing))

    now = datetime.now(timezone.utc)
    store_name = current_user.vendor_name or f"{current_user.full_name}'s Kitchen"
    doc = {
        "owner_user_id": current_user.id,
        "store_name": store_name,
        "owner_name": current_user.full_name,
        "description": "Authentic South Indian tiffin, meals, and multi-sector culinary kitchen in Coimbatore.",
        "cuisine": "South Indian & Multi-Sector",
        "contact_email": current_user.email,
        "contact_phone": current_user.phone,
        "operating_hours": "Mon–Sun • 7:00 AM – 10:30 PM",
        "location": "RS Puram, Coimbatore, Tamil Nadu",
        "is_accepting_orders": True,
        "approval_status": "Approved",
        "rating": 4.9,
        "created_at": now,
        "updated_at": now,
    }
    try:
        result = await vendors.insert_one(doc)
        doc["_id"] = result.inserted_id
    except DuplicateKeyError:
        existing = await vendors.find_one({"owner_user_id": current_user.id})
        if existing is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to initialize vendor profile.",
            )
        doc = existing

    return VendorProfilePublic(**serialize_vendor(doc))


async def create_vendor_profile(
    db: AsyncDatabase,
    current_user: UserPublic,
    payload: VendorProfileCreate,
) -> VendorProfilePublic:
    """Create a vendor profile for the authenticated vendor user."""
    vendors = db[VENDORS_COLLECTION]
    existing = await vendors.find_one({"owner_user_id": current_user.id})
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Vendor profile already exists for this account.",
        )

    now = datetime.now(timezone.utc)
    doc = {
        "owner_user_id": current_user.id,
        "store_name": payload.store_name.strip(),
        "owner_name": (payload.owner_name or current_user.full_name).strip(),
        "description": payload.description.strip(),
        "cuisine": payload.cuisine.strip(),
        "contact_email": str(payload.contact_email or current_user.email).lower(),
        "contact_phone": payload.contact_phone.strip() or current_user.phone,
        "operating_hours": payload.operating_hours.strip(),
        "location": payload.location.strip(),
        "is_accepting_orders": payload.is_accepting_orders,
        "approval_status": "Approved",
        "rating": 4.9,
        "created_at": now,
        "updated_at": now,
    }
    result = await vendors.insert_one(doc)
    doc["_id"] = result.inserted_id
    return VendorProfilePublic(**serialize_vendor(doc))


async def update_vendor_profile(
    db: AsyncDatabase,
    current_user: UserPublic,
    payload: VendorProfileUpdate,
) -> VendorProfilePublic:
    """Update the authenticated vendor's store profile and sync store name to their menu."""
    profile = await get_or_create_vendor_for_user(db, current_user)
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        return profile

    cleaned_updates = {}
    for key, value in updates.items():
        if isinstance(value, str):
            cleaned_updates[key] = value.strip()
        else:
            cleaned_updates[key] = value
    cleaned_updates["updated_at"] = datetime.now(timezone.utc)

    vendors = db[VENDORS_COLLECTION]
    await vendors.update_one(
        {"_id": ObjectId(profile.id)},
        {"$set": cleaned_updates},
    )

    if "store_name" in cleaned_updates:
        await db[FOODS_COLLECTION].update_many(
            {"vendor_user_id": current_user.id},
            {"$set": {"vendor_name": cleaned_updates["store_name"]}},
        )

    updated_doc = await vendors.find_one({"_id": ObjectId(profile.id)})
    return VendorProfilePublic(**serialize_vendor(updated_doc))


async def list_vendors(
    db: AsyncDatabase,
    search: Optional[str] = None,
    cuisine: Optional[str] = None,
    accepting_only: bool = False,
) -> list[VendorProfilePublic]:
    """List vendor profiles with optional search and cuisine filters."""
    query: dict = {}
    if accepting_only:
        query["is_accepting_orders"] = True
    if cuisine and cuisine.strip().lower() != "all":
        query["cuisine"] = {"$regex": cuisine.strip(), "$options": "i"}
    if search and search.strip():
        term = search.strip()
        query["$or"] = [
            {"store_name": {"$regex": term, "$options": "i"}},
            {"cuisine": {"$regex": term, "$options": "i"}},
            {"description": {"$regex": term, "$options": "i"}},
        ]

    cursor = db[VENDORS_COLLECTION].find(query).sort("rating", -1)
    docs = await cursor.to_list(length=100)
    return [VendorProfilePublic(**serialize_vendor(d)) for d in docs]


async def get_vendor_by_id(db: AsyncDatabase, vendor_id: str) -> VendorProfilePublic:
    """Retrieve a single vendor profile by ObjectId."""
    if not ObjectId.is_valid(vendor_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid vendor ID format.",
        )

    doc = await db[VENDORS_COLLECTION].find_one({"_id": ObjectId(vendor_id)})
    if doc is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Vendor not found.",
        )
    return VendorProfilePublic(**serialize_vendor(doc))
