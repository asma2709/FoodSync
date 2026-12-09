from datetime import datetime, timezone

from bson import ObjectId
from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.core.security import create_access_token, hash_password, verify_password
from app.models.user import USERS_COLLECTION, UserRole, serialize_user
from app.schemas.user import UserLoginRequest, UserPublic, UserRegisterRequest


async def register_user(
    db: AsyncDatabase,
    payload: UserRegisterRequest,
) -> tuple[UserPublic, str]:
    """Register a new user in MongoDB Atlas and return the public profile and JWT."""
    normalized_email = payload.email.strip().lower()
    users = db[USERS_COLLECTION]

    existing = await users.find_one({"email": normalized_email})
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    now = datetime.now(timezone.utc)
    vendor_name = payload.vendor_name.strip() if payload.vendor_name else None
    if payload.role == UserRole.VENDOR and not vendor_name:
        vendor_name = f"{payload.full_name.strip()}'s Kitchen"

    organization_name = (
        payload.organization_name.strip() if payload.organization_name else None
    )

    doc = {
        "full_name": payload.full_name.strip(),
        "email": normalized_email,
        "phone": payload.phone.strip(),
        "hashed_password": hash_password(payload.password),
        "role": payload.role.value,
        "vendor_name": vendor_name,
        "organization_name": organization_name,
        "is_active": True,
        "created_at": now,
        "updated_at": now,
    }

    try:
        result = await users.insert_one(doc)
    except DuplicateKeyError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        ) from exc

    doc["_id"] = result.inserted_id
    user_public = UserPublic(**serialize_user(doc))
    access_token = create_access_token(
        subject=user_public.id,
        extra_claims={"role": user_public.role.value, "email": user_public.email},
    )
    return user_public, access_token


async def authenticate_user(
    db: AsyncDatabase,
    payload: UserLoginRequest,
) -> tuple[UserPublic, str]:
    """Verify credentials against MongoDB Atlas and issue a JWT access token."""
    normalized_email = payload.email.strip().lower()
    users = db[USERS_COLLECTION]

    doc = await users.find_one({"email": normalized_email})
    if doc is None or not verify_password(payload.password, doc.get("hashed_password", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    if not doc.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account is inactive.",
        )

    user_public = UserPublic(**serialize_user(doc))
    access_token = create_access_token(
        subject=user_public.id,
        extra_claims={"role": user_public.role.value, "email": user_public.email},
    )
    return user_public, access_token


async def get_user_by_id(db: AsyncDatabase, user_id: str) -> UserPublic | None:
    """Fetch a user by MongoDB ObjectId string."""
    if not ObjectId.is_valid(user_id):
        return None

    doc = await db[USERS_COLLECTION].find_one({"_id": ObjectId(user_id)})
    if doc is None:
        return None

    return UserPublic(**serialize_user(doc))
