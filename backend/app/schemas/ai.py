from enum import Enum
from typing import Literal, Optional

from pydantic import BaseModel, Field


class DietaryFilter(str, Enum):
    """Strict dietary filter options."""

    ALL = "all"
    VEG = "veg"
    NON_VEG = "non_veg"


class AIRecommendationRequest(BaseModel):
    """Request payload for FoodSync AI food recommendations."""

    budget_inr: float = Field(..., ge=20, le=50000)
    dietary: DietaryFilter = DietaryFilter.ALL
    high_protein: bool = False
    quick_prep: bool = False
    category: Optional[str] = Field(default=None, max_length=60)
    prompt: str = Field(default="", max_length=400)
    location: str = Field(default="RS Puram, Coimbatore, Tamil Nadu", max_length=200)
    limit: int = Field(default=5, ge=1, le=12)


class AIRecommendedDish(BaseModel):
    """A single recommended dish sourced directly from MongoDB Atlas."""

    id: str
    vendor_id: str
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
    reason: str


class AIRecommendationResponse(BaseModel):
    """Structured recommendation response with transparent AI/rule-based mode."""

    mode: Literal["ai", "rule_based"]
    provider_label: str
    summary: str
    location: str
    budget_inr: float
    recommendations: list[AIRecommendedDish]
