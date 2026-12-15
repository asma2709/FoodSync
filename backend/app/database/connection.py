import logging
from typing import Optional

from fastapi import HTTPException, status
from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import PyMongoError

from app.core.config import settings

logger = logging.getLogger(__name__)


class DatabaseManager:
    """Manages the asynchronous PyMongo client and database lifecycle."""

    client: Optional[AsyncMongoClient] = None
    database: Optional[AsyncDatabase] = None


db_manager = DatabaseManager()


async def connect_to_mongo() -> None:
    """Initialize the async MongoDB client and verify connectivity."""
    try:
        client: AsyncMongoClient = AsyncMongoClient(
            settings.MONGODB_URL,
            serverSelectionTimeoutMS=10000,
            connectTimeoutMS=10000,
            socketTimeoutMS=20000,
            maxPoolSize=20,
            minPoolSize=1,
            retryWrites=True,
        )
        await client.admin.command("ping")
        db_manager.client = client
        db_manager.database = client[settings.DATABASE_NAME]
        logger.info("Connected to MongoDB database '%s'.", settings.DATABASE_NAME)
    except PyMongoError as exc:
        logger.warning(
            "MongoDB connection unavailable at startup (%s). "
            "The API will run, but database operations will fail until MongoDB is reachable.",
            type(exc).__name__,
        )
        await client.close()
        db_manager.client = None
        db_manager.database = None


async def close_mongo_connection() -> None:
    """Close the MongoDB client connection on application shutdown."""
    if db_manager.client is not None:
        await db_manager.client.close()
        db_manager.client = None
        db_manager.database = None
        logger.info("Closed MongoDB connection.")


def get_database() -> AsyncDatabase:
    """Return the active async MongoDB database instance."""
    if db_manager.database is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection is unavailable. Please try again later.",
        )
    return db_manager.database


async def check_database_health() -> str:
    """Check whether MongoDB is reachable without exposing connection secrets."""
    if db_manager.client is None:
        return "disconnected"

    try:
        await db_manager.client.admin.command("ping")
        return "connected"
    except PyMongoError:
        return "disconnected"
