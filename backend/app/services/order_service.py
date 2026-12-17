from collections import defaultdict
from datetime import datetime, timezone
from typing import Optional
import uuid

from bson import ObjectId
from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.models.food import FOODS_COLLECTION
from app.models.order import (
    ORDERS_COLLECTION,
    VALID_ORDER_TRANSITIONS,
    OrderStatus,
    serialize_order,
)
from app.models.user import UserRole
from app.schemas.order import OrderCreateRequest, OrderPublic
from app.schemas.user import UserPublic


async def create_orders_from_checkout(
    db: AsyncDatabase,
    current_user: UserPublic,
    payload: OrderCreateRequest,
) -> list[OrderPublic]:
    """Validate food availability & stock, compute prices on backend, and persist order(s)."""
    foods_col = db[FOODS_COLLECTION]
    orders_col = db[ORDERS_COLLECTION]

    # Aggregate requested quantities per food_id
    qty_by_food_id: dict[str, int] = defaultdict(int)
    for item in payload.items:
        if not ObjectId.is_valid(item.food_id):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid food_id format: {item.food_id}",
            )
        qty_by_food_id[item.food_id] += item.quantity

    food_object_ids = [ObjectId(fid) for fid in qty_by_food_id.keys()]
    food_docs = await foods_col.find({"_id": {"$in": food_object_ids}}).to_list(length=100)
    docs_by_id = {str(doc["_id"]): doc for doc in food_docs}

    if len(docs_by_id) != len(qty_by_food_id):
        missing = [fid for fid in qty_by_food_id if fid not in docs_by_id]
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Food item(s) not found: {', '.join(missing)}",
        )

    # Validate availability & stock, and group by vendor_user_id
    grouped_by_vendor: dict[str, list[tuple[dict, int]]] = defaultdict(list)
    for fid, requested_qty in qty_by_food_id.items():
        doc = docs_by_id[fid]
        if not bool(doc.get("is_available", False)):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"'{doc['name']}' is currently unavailable.",
            )
        available_stock = int(doc.get("stock_quantity", 0))
        if available_stock < requested_qty:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Insufficient stock for '{doc['name']}'. Requested {requested_qty}, available {available_stock}.",
            )
        grouped_by_vendor[str(doc["vendor_user_id"])].append((doc, requested_qty))

    now = datetime.now(timezone.utc)
    created_orders: list[OrderPublic] = []

    for vendor_user_id, vendor_lines in grouped_by_vendor.items():
        first_doc = vendor_lines[0][0]
        order_items = []
        total_amount = 0.0

        for doc, qty in vendor_lines:
            unit_price = round(float(doc["price"]), 2)
            line_total = round(unit_price * qty, 2)
            total_amount = round(total_amount + line_total, 2)

            order_items.append(
                {
                    "food_id": str(doc["_id"]),
                    "name": doc["name"],
                    "unit_price": unit_price,
                    "quantity": qty,
                    "line_total": line_total,
                    "image_url": doc.get("image_url", "/images/hero-meals.jpg"),
                }
            )

            # Update stock in MongoDB foods collection
            new_stock = int(doc.get("stock_quantity", 0)) - qty
            await foods_col.update_one(
                {"_id": doc["_id"]},
                {
                    "$set": {
                        "stock_quantity": max(0, new_stock),
                        "is_available": new_stock > 0,
                        "updated_at": now,
                    }
                },
            )

        order_number = f"FS-{uuid.uuid4().hex[:6].upper()}"
        order_doc = {
            "order_number": order_number,
            "customer_user_id": current_user.id,
            "customer_name": current_user.full_name,
            "customer_email": current_user.email,
            "vendor_id": str(first_doc["vendor_id"]),
            "vendor_user_id": vendor_user_id,
            "vendor_name": first_doc["vendor_name"],
            "organization_name": (
                payload.organization_name.strip()
                if payload.organization_name
                else (current_user.organization_name or "Kovai Multi-Sector Hub, Coimbatore")
            ),
            "location": payload.location.strip(),
            "delivery_notes": payload.delivery_notes.strip(),
            "items": order_items,
            "total_amount": total_amount,
            "status": OrderStatus.PENDING.value,
            "payment_status": "pending_integration",
            "created_at": now,
            "updated_at": now,
        }

        result = await orders_col.insert_one(order_doc)
        order_doc["_id"] = result.inserted_id
        created_orders.append(OrderPublic(**serialize_order(order_doc)))

    return created_orders


async def list_customer_orders(
    db: AsyncDatabase,
    current_user: UserPublic,
) -> list[OrderPublic]:
    """Return orders placed by the authenticated customer only."""
    cursor = (
        db[ORDERS_COLLECTION]
        .find({"customer_user_id": current_user.id})
        .sort("created_at", -1)
    )
    docs = await cursor.to_list(length=200)
    return [OrderPublic(**serialize_order(d)) for d in docs]


async def list_vendor_orders(
    db: AsyncDatabase,
    current_user: UserPublic,
    status_filter: Optional[OrderStatus] = None,
) -> list[OrderPublic]:
    """Return orders belonging exclusively to the authenticated vendor."""
    query: dict = {"vendor_user_id": current_user.id}
    if status_filter is not None:
        query["status"] = status_filter.value

    cursor = db[ORDERS_COLLECTION].find(query).sort("created_at", -1)
    docs = await cursor.to_list(length=200)
    return [OrderPublic(**serialize_order(d)) for d in docs]


async def get_order_by_id(
    db: AsyncDatabase,
    order_id: str,
    current_user: UserPublic,
) -> OrderPublic:
    """Fetch a single order, enforcing customer or vendor ownership."""
    if not ObjectId.is_valid(order_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid order ID format.",
        )

    doc = await db[ORDERS_COLLECTION].find_one({"_id": ObjectId(order_id)})
    if doc is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found.",
        )

    is_customer_owner = (
        current_user.role == UserRole.CUSTOMER
        and str(doc["customer_user_id"]) == current_user.id
    )
    is_vendor_owner = (
        current_user.role == UserRole.VENDOR
        and str(doc["vendor_user_id"]) == current_user.id
    )

    if not (is_customer_owner or is_vendor_owner):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to view this order.",
        )

    return OrderPublic(**serialize_order(doc))


async def update_order_status(
    db: AsyncDatabase,
    order_id: str,
    current_user: UserPublic,
    next_status: OrderStatus,
) -> OrderPublic:
    """Validate ownership and state transition, then update order status."""
    if not ObjectId.is_valid(order_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid order ID format.",
        )

    orders_col = db[ORDERS_COLLECTION]
    doc = await orders_col.find_one({"_id": ObjectId(order_id)})
    if doc is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found.",
        )

    if str(doc["vendor_user_id"]) != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update orders belonging to your own kitchen.",
        )

    current_status = OrderStatus(doc["status"])
    allowed_next = VALID_ORDER_TRANSITIONS.get(current_status, set())
    if next_status not in allowed_next:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid status transition from '{current_status.value}' to '{next_status.value}'.",
        )

    now = datetime.now(timezone.utc)
    await orders_col.update_one(
        {"_id": ObjectId(order_id)},
        {"$set": {"status": next_status.value, "updated_at": now}},
    )
    updated = await orders_col.find_one({"_id": ObjectId(order_id)})
    return OrderPublic(**serialize_order(updated))
