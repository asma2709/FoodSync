from typing import Optional

from fastapi import APIRouter, Depends, Query, status
from pymongo.asynchronous.database import AsyncDatabase

from app.core.dependencies import require_vendor
from app.database.connection import get_database
from app.schemas.user import UserPublic
from app.schemas.vendor import (
    VendorProfileCreate,
    VendorProfilePublic,
    VendorProfileUpdate,
)
from app.services.vendor_service import (
    create_vendor_profile,
    get_or_create_vendor_for_user,
    get_vendor_by_id,
    list_vendors,
    update_vendor_profile,
)

router = APIRouter(prefix="/api/vendors", tags=["Vendors"])


@router.get(
    "",
    response_model=list[VendorProfilePublic],
    summary="List active vendors",
)
async def get_vendors(
    search: Optional[str] = Query(default=None, max_length=100),
    cuisine: Optional[str] = Query(default=None, max_length=100),
    accepting_only: bool = Query(default=False),
    db: AsyncDatabase = Depends(get_database),
) -> list[VendorProfilePublic]:
    """Browse FoodSync culinary vendors."""
    return await list_vendors(db, search=search, cuisine=cuisine, accepting_only=accepting_only)


@router.get(
    "/me",
    response_model=VendorProfilePublic,
    summary="Get authenticated vendor profile",
)
async def get_my_vendor_profile(
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> VendorProfilePublic:
    """Return the store profile of the authenticated vendor."""
    return await get_or_create_vendor_for_user(db, current_user)


@router.post(
    "/me",
    response_model=VendorProfilePublic,
    status_code=status.HTTP_201_CREATED,
    summary="Create vendor store profile",
)
async def create_my_vendor_profile(
    payload: VendorProfileCreate,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> VendorProfilePublic:
    """Create a new store profile for the authenticated vendor."""
    return await create_vendor_profile(db, current_user, payload)


@router.put(
    "/me",
    response_model=VendorProfilePublic,
    summary="Update authenticated vendor profile",
)
async def update_my_vendor_profile(
    payload: VendorProfileUpdate,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> VendorProfilePublic:
    """Update store details for the authenticated vendor."""
    return await update_vendor_profile(db, current_user, payload)


@router.get(
    "/{vendor_id}",
    response_model=VendorProfilePublic,
    summary="Get vendor profile by ID",
)
async def get_vendor(
    vendor_id: str,
    db: AsyncDatabase = Depends(get_database),
) -> VendorProfilePublic:
    """Retrieve a single vendor profile by ID."""
    return await get_vendor_by_id(db, vendor_id)
