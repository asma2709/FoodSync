from fastapi import APIRouter, Depends, status
from pymongo.asynchronous.database import AsyncDatabase

from app.core.dependencies import get_current_user
from app.database.connection import get_database
from app.schemas.user import (
    TokenResponse,
    UserLoginRequest,
    UserPublic,
    UserRegisterRequest,
)
from app.services.auth_service import authenticate_user, register_user

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
)
async def register(
    payload: UserRegisterRequest,
    db: AsyncDatabase = Depends(get_database),
) -> TokenResponse:
    """Create a new user account and return a JWT access token."""
    user, access_token = await register_user(db, payload)
    return TokenResponse(access_token=access_token, user=user)


@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Authenticate user and obtain JWT",
)
async def login(
    payload: UserLoginRequest,
    db: AsyncDatabase = Depends(get_database),
) -> TokenResponse:
    """Authenticate with email and password and return a JWT access token."""
    user, access_token = await authenticate_user(db, payload)
    return TokenResponse(access_token=access_token, user=user)


@router.get(
    "/me",
    response_model=UserPublic,
    summary="Get current authenticated user profile",
)
async def get_me(
    current_user: UserPublic = Depends(get_current_user),
) -> UserPublic:
    """Return the profile of the currently authenticated user."""
    return current_user
