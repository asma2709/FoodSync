from fastapi import APIRouter, Depends
from pymongo.asynchronous.database import AsyncDatabase

from app.core.dependencies import get_current_user
from app.database.connection import get_database
from app.schemas.ai import AIRecommendationRequest, AIRecommendationResponse
from app.schemas.user import UserPublic
from app.services.ai_service import get_ai_recommendations

router = APIRouter(prefix="/api/ai", tags=["AI Assistant"])


@router.post(
    "/recommendations",
    response_model=AIRecommendationResponse,
    summary="Get food recommendations from MongoDB Atlas catalog",
)
async def recommend_food(
    payload: AIRecommendationRequest,
    _: UserPublic = Depends(get_current_user),
    db: AsyncDatabase = Depends(get_database),
) -> AIRecommendationResponse:
    """Return strictly filtered, INR-priced food recommendations from MongoDB Atlas."""
    return await get_ai_recommendations(db, payload)
