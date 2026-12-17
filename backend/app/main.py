from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.config import settings
from app.database.connection import close_mongo_connection, connect_to_mongo, db_manager
from app.database.seed import seed_initial_data
from app.models.food import ensure_food_indexes
from app.models.order import ensure_order_indexes
from app.models.user import ensure_user_indexes
from app.models.vendor import ensure_vendor_indexes
from app.routers.ai import router as ai_router
from app.routers.auth import router as auth_router
from app.routers.foods import router as foods_router
from app.routers.health import router as health_router
from app.routers.orders import router as orders_router
from app.routers.vendors import router as vendors_router

logging.basicConfig(
    level=logging.INFO if not settings.DEBUG else logging.DEBUG,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_: FastAPI):
    """Manage application startup and shutdown resources."""
    await connect_to_mongo()
    if db_manager.database is not None:
        await ensure_user_indexes(db_manager.database)
        await ensure_vendor_indexes(db_manager.database)
        await ensure_food_indexes(db_manager.database)
        await ensure_order_indexes(db_manager.database)
        await seed_initial_data(db_manager.database)
    try:
        yield
    finally:
        await close_mongo_connection()


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Backend API for FoodSync (Phase 3: Food & Vendor Management).",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(StarletteHTTPException)
async def http_exception_handler(_: Request, exc: StarletteHTTPException) -> JSONResponse:
    """Return consistent JSON responses for HTTP exceptions."""
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail},
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    """Return consistent JSON responses for request validation errors."""
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "detail": "Validation error",
            "errors": exc.errors(),
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(_: Request, exc: Exception) -> JSONResponse:
    """Catch unhandled exceptions without leaking internal details."""
    logger.exception("Unhandled server error: %s", type(exc).__name__)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal server error"},
    )


app.include_router(health_router)
app.include_router(auth_router)
app.include_router(vendors_router)
app.include_router(foods_router)
app.include_router(orders_router)
app.include_router(ai_router)


@app.get("/", tags=["Root"], summary="Root Endpoint")
async def root() -> dict[str, str]:
    """Return basic service metadata."""
    return {
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running",
        "docs": "/docs",
    }
