from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator


class FoodItemCreate(BaseModel):
    """Payload for creating a new menu food item."""

    name: str = Field(..., min_length=2, max_length=140)
    description: str = Field(..., min_length=4, max_length=600)
    price: float = Field(..., gt=0, le=50000)
    category: str = Field(..., min_length=2, max_length=60)
    is_veg: bool = True
    prep_time: str = Field(default="12 min", max_length=40)
    calories: int = Field(default=450, ge=0, le=5000)
    protein: str = Field(default="24g", max_length=30)
    dietary_tags: list[str] = Field(default_factory=list, max_length=10)
    stock_quantity: int = Field(default=25, ge=0, le=10000)
    is_available: bool = True
    image_url: str = Field(default="/images/hero-meals.jpg", max_length=500)

    @field_validator("name", "description", "category")
    @classmethod
    def strip_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be blank.")
        return cleaned


class FoodItemUpdate(BaseModel):
    """Payload for updating an existing menu food item."""

    name: Optional[str] = Field(default=None, min_length=2, max_length=140)
    description: Optional[str] = Field(default=None, min_length=4, max_length=600)
    price: Optional[float] = Field(default=None, gt=0, le=50000)
    category: Optional[str] = Field(default=None, min_length=2, max_length=60)
    is_veg: Optional[bool] = None
    prep_time: Optional[str] = Field(default=None, max_length=40)
    calories: Optional[int] = Field(default=None, ge=0, le=5000)
    protein: Optional[str] = Field(default=None, max_length=30)
    dietary_tags: Optional[list[str]] = Field(default=None, max_length=10)
    stock_quantity: Optional[int] = Field(default=None, ge=0, le=10000)
    is_available: Optional[bool] = None
    image_url: Optional[str] = Field(default=None, max_length=500)


class FoodAvailabilityUpdate(BaseModel):
    """Payload for toggling food availability or updating stock quantity."""

    is_available: Optional[bool] = None
    stock_quantity: Optional[int] = Field(default=None, ge=0, le=10000)


class FoodItemPublic(BaseModel):
    """Public representation of a menu food item."""

    id: str
    vendor_id: str
    vendor_user_id: str
    vendor_name: str
    name: str
    description: str
    price: float
    category: str
    is_veg: bool
    prep_time: str
    calories: int
    protein: str
    dietary_tags: list[str]
    stock_quantity: int
    is_available: bool
    image_url: str
    rating: float
    created_at: datetime
    updated_at: datetime
