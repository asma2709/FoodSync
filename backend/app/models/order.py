from enum import Enum
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

ORDERS_COLLECTION = "orders"


class OrderStatus(str, Enum):
    """Supported FoodSync order lifecycle statuses."""

    PENDING = "Pending"
    ACCEPTED = "Accepted"
    PREPARING = "Preparing"
    READY = "Ready"
    COMPLETED = "Completed"
    REJECTED = "Rejected"
    CANCELLED = "Cancelled"


VALID_ORDER_TRANSITIONS: dict[OrderStatus, set[OrderStatus]] = {
    OrderStatus.PENDING: {OrderStatus.ACCEPTED, OrderStatus.REJECTED, OrderStatus.CANCELLED},
    OrderStatus.ACCEPTED: {OrderStatus.PREPARING, OrderStatus.CANCELLED},
    OrderStatus.PREPARING: {OrderStatus.READY},
    OrderStatus.READY: {OrderStatus.COMPLETED},
    OrderStatus.COMPLETED: set(),
    OrderStatus.REJECTED: set(),
    OrderStatus.CANCELLED: set(),
}


def serialize_order(doc: dict[str, Any]) -> dict[str, Any]:
    """Convert a MongoDB order document into a clean API dictionary."""
    return {
        "id": str(doc["_id"]),
        "order_number": doc["order_number"],
        "customer_user_id": str(doc["customer_user_id"]),
        "customer_name": doc["customer_name"],
        "customer_email": doc["customer_email"],
        "vendor_id": str(doc["vendor_id"]),
        "vendor_user_id": str(doc["vendor_user_id"]),
        "vendor_name": doc["vendor_name"],
        "organization_name": doc.get("organization_name", ""),
        "location": doc["location"],
        "delivery_notes": doc.get("delivery_notes", ""),
        "items": doc["items"],
        "total_amount": float(doc["total_amount"]),
        "status": doc["status"],
        "payment_status": doc.get("payment_status", "pending_integration"),
        "created_at": doc["created_at"],
        "updated_at": doc["updated_at"],
    }


async def ensure_order_indexes(db: AsyncDatabase) -> None:
    """Create indexes for customer, vendor, and status order queries."""
    collection = db[ORDERS_COLLECTION]
    await collection.create_index("customer_user_id")
    await collection.create_index("vendor_user_id")
    await collection.create_index("vendor_id")
    await collection.create_index("status")
    await collection.create_index("created_at")
