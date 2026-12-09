from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field, field_validator


class VendorProfileCreate(BaseModel):
    """Payload for creating a vendor store profile."""

    store_name: str = Field(..., min_length=2, max_length=120)
    owner_name: Optional[str] = Field(default=None, max_length=120)
    description: str = Field(default="", max_length=600)
    cuisine: str = Field(default="Multi-Sector Culinary", min_length=2, max_length=100)
    contact_email: Optional[EmailStr] = None
    contact_phone: str = Field(default="", max_length=30)
    operating_hours: str = Field(default="Mon–Sun • 8:00 AM – 9:00 PM", max_length=120)
    location: str = Field(default="", max_length=200)
    is_accepting_orders: bool = True

    @field_validator("store_name", "cuisine")
    @classmethod
    def require_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be blank.")
        return cleaned


class VendorProfileUpdate(BaseModel):
    """Payload for updating a vendor store profile."""

    store_name: Optional[str] = Field(default=None, min_length=2, max_length=120)
    owner_name: Optional[str] = Field(default=None, max_length=120)
    description: Optional[str] = Field(default=None, max_length=600)
    cuisine: Optional[str] = Field(default=None, min_length=2, max_length=100)
    contact_email: Optional[EmailStr] = None
    contact_phone: Optional[str] = Field(default=None, max_length=30)
    operating_hours: Optional[str] = Field(default=None, max_length=120)
    location: Optional[str] = Field(default=None, max_length=200)
    is_accepting_orders: Optional[bool] = None


class VendorProfilePublic(BaseModel):
    """Public representation of a FoodSync vendor profile."""

    id: str
    owner_user_id: str
    store_name: str
    owner_name: str
    description: str
    cuisine: str
    contact_email: str
    contact_phone: str
    operating_hours: str
    location: str
    is_accepting_orders: bool
    approval_status: str
    rating: float
    created_at: datetime
    updated_at: datetime
