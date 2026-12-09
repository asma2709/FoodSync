from typing import Optional

from fastapi import APIRouter, Depends, Query, status
from pymongo.asynchronous.database import AsyncDatabase

from app.core.dependencies import get_current_user, require_customer, require_vendor
from app.database.connection import get_database
from app.models.order import OrderStatus
from app.schemas.order import (
    OrderCreateRequest,
    OrderPublic,
    OrderStatusUpdateRequest,
)
from app.schemas.user import UserPublic
from app.services.order_service import (
    create_orders_from_checkout,
    get_order_by_id,
    list_customer_orders,
    list_vendor_orders,
    update_order_status,
)

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.post(
    "",
    response_model=list[OrderPublic],
    status_code=status.HTTP_201_CREATED,
    summary="Place order(s) from customer cart",
)
async def create_order(
    payload: OrderCreateRequest,
    current_user: UserPublic = Depends(require_customer),
    db: AsyncDatabase = Depends(get_database),
) -> list[OrderPublic]:
    """Create persistent order(s) with backend-calculated pricing and stock validation."""
    return await create_orders_from_checkout(db, current_user, payload)


@router.get(
    "/my",
    response_model=list[OrderPublic],
    summary="Get authenticated customer's order history",
)
async def get_my_orders(
    current_user: UserPublic = Depends(require_customer),
    db: AsyncDatabase = Depends(get_database),
) -> list[OrderPublic]:
    """Return all orders belonging to the authenticated customer."""
    return await list_customer_orders(db, current_user)


@router.get(
    "/vendor",
    response_model=list[OrderPublic],
    summary="Get authenticated vendor's incoming and historical orders",
)
async def get_vendor_orders(
    status_filter: Optional[OrderStatus] = Query(default=None, alias="status"),
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> list[OrderPublic]:
    """Return all orders belonging to the authenticated vendor."""
    return await list_vendor_orders(db, current_user, status_filter=status_filter)


@router.get(
    "/{order_id}",
    response_model=OrderPublic,
    summary="Get single order details",
)
async def get_order(
    order_id: str,
    current_user: UserPublic = Depends(get_current_user),
    db: AsyncDatabase = Depends(get_database),
) -> OrderPublic:
    """Return a single order if owned by the authenticated customer or vendor."""
    return await get_order_by_id(db, order_id, current_user)


@router.patch(
    "/{order_id}/status",
    response_model=OrderPublic,
    summary="Update vendor order status",
)
async def patch_order_status(
    order_id: str,
    payload: OrderStatusUpdateRequest,
    current_user: UserPublic = Depends(require_vendor),
    db: AsyncDatabase = Depends(get_database),
) -> OrderPublic:
    """Advance or update order status for a vendor-owned order."""
    return await update_order_status(db, order_id, current_user, payload.status)
