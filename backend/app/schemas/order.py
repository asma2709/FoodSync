from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator

from app.models.order import OrderStatus


class OrderItemRequest(BaseModel):
    """Order line item from client (never includes price; backend computes price)."""

    food_id: str = Field(..., min_length=1, max_length=64)
    quantity: int = Field(..., ge=1, le=100)


class OrderCreateRequest(BaseModel):
    """Payload for placing an order from the customer cart/checkout."""

    items: list[OrderItemRequest] = Field(..., min_length=1, max_length=50)
    location: str = Field(..., min_length=2, max_length=200)
    organization_name: Optional[str] = Field(default=None, max_length=150)
    delivery_notes: str = Field(default="", max_length=400)

    @field_validator("location")
    @classmethod
    def require_location(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Delivery location cannot be blank.")
        return cleaned


class OrderStatusUpdateRequest(BaseModel):
    """Payload for advancing or updating an order's lifecycle status."""

    status: OrderStatus


class OrderItemPublic(BaseModel):
    """Serialized order line item with backend-computed pricing."""

    food_id: str
    name: str
    unit_price: float
    quantity: int
    line_total: float
    image_url: str = "/images/hero-meals.jpg"


class OrderPublic(BaseModel):
    """Public representation of a persisted FoodSync order."""

    id: str
    order_number: str
    customer_user_id: str
    customer_name: str
    customer_email: str
    vendor_id: str
    vendor_user_id: str
    vendor_name: str
    organization_name: str
    location: str
    delivery_notes: str
    items: list[OrderItemPublic]
    total_amount: float
    status: OrderStatus
    payment_status: str
    created_at: datetime
    updated_at: datetime
