from typing import Optional

from fastapi import APIRouter, Depends, Query, status
from pymongo.asynchronous.database import AsyncDatabase

from app.core.dependencies import require_vendor
from app.database.connection import get_database
from app.schemas.food import (
    FoodAvailabilityUpdate,
    FoodItemCreate,
    FoodItemPublic,
    FoodItemUpdate,
)
from app.schemas.user import UserPublic
from app.services.food_service import (
    create_food_item,
    delete_food_item,
    get_food_by_id,
    get_food_categories,
    list_foods,
    list_vendor_foods,
    update_food_availability,
    update_food_item,
)

router = APIRouter(prefix="/api/foods", tags=["Foods"])


@router.get(
    "",
    response_model=list[FoodItemPublic],
    summary="Browse, search, and filter food items",
)
async def browse_foods(
    search: Optional[str] = Query(default=None, max_length=120),
    category: Optional[str] = Query(default=None, max_length=60),
    is_veg: Optional[bool] = Query(default=None),
    min_price: Optional[float] = Query(default=None, ge=0),
    max_price: Optional[float] = Query(default=None, ge=0),
    available_only: bool = Query(default=True),
    dietary: Optional[str] = Query(default=None, max_length=60),
    vendor_id: Optional[str] = Query(default=None, max_length=60),
    db: AsyncDatabase = Depends(get_database),
) -> list[FoodItemPublic]:
    """Browse available food items with search, category, dietary, and price filters."""
    return await list_foods(
        db,
        search=search,
        category=category,
        is_veg=is_veg,
        min_price=min_price,
        max_price=max_price,
        available_only=available_only,
        dietary=dietary,
        vendor_id=vendor_id,
    )


@router.get(
    "/categories",
    summary="List available food categories and dietary tags",
)
async def get_categories(
    db: AsyncDatabase = Depends(get_database),
) -> dict[str, list[str]]:
    """Return distinct categories and dietary tags from MongoDB."""
    return await get_food_categories(db)


@router.get(
    "/vendor/me",
    response_model=list[FoodItemPublic],
    summary="List authenticated vendor's own menu",
)
async def get_my_menu(
    search: Optional[str] = Query(default=None, max_length=120),
    category: Optional[str] = Query(default=None, max_length=60),
    is_veg: Optional[bool] = Query(default=None),
    available_only: Optional[bool] = Query(default=None),
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> list[FoodItemPublic]:
    """Return all menu items owned by the authenticated vendor."""
    return await list_vendor_foods(
        db,
        current_user=current_user,
        search=search,
        category=category,
        is_veg=is_veg,
        available_only=available_only,
    )


@router.get(
    "/{food_id}",
    response_model=FoodItemPublic,
    summary="Get food item details",
)
async def get_food(
    food_id: str,
    db: AsyncDatabase = Depends(get_database),
) -> FoodItemPublic:
    """Return a single food item by ID."""
    return await get_food_by_id(db, food_id)


@router.post(
    "",
    response_model=FoodItemPublic,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new food item",
)
async def create_food(
    payload: FoodItemCreate,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> FoodItemPublic:
    """Create a menu item owned by the authenticated vendor."""
    return await create_food_item(db, current_user, payload)


@router.put(
    "/{food_id}",
    response_model=FoodItemPublic,
    summary="Update a vendor-owned food item",
)
async def update_food(
    food_id: str,
    payload: FoodItemUpdate,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> FoodItemPublic:
    """Update a food item owned by the authenticated vendor."""
    return await update_food_item(db, food_id, current_user, payload)


@router.patch(
    "/{food_id}/availability",
    response_model=FoodItemPublic,
    summary="Toggle food availability or update inventory stock",
)
async def patch_food_availability(
    food_id: str,
    payload: FoodAvailabilityUpdate,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> FoodItemPublic:
    """Update availability status and/or stock quantity for a vendor-owned food item."""
    return await update_food_availability(db, food_id, current_user, payload)


@router.delete(
    "/{food_id}",
    summary="Delete a vendor-owned food item",
)
async def delete_food(
    food_id: str,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> dict[str, str]:
    """Delete a food item owned by the authenticated vendor."""
    return await delete_food_item(db, food_id, current_user)
