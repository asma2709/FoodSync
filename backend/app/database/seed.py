from datetime import datetime, timezone
import logging

from pymongo.asynchronous.database import AsyncDatabase

from app.core.security import hash_password
from app.models.food import FOODS_COLLECTION
from app.models.user import USERS_COLLECTION, UserRole
from app.models.vendor import VENDORS_COLLECTION

logger = logging.getLogger(__name__)


async def seed_initial_data(db: AsyncDatabase) -> None:
    """Idempotently seed demo users, vendors, and menu items if collections are empty."""
    now = datetime.now(timezone.utc)
    users_col = db[USERS_COLLECTION]
    vendors_col = db[VENDORS_COLLECTION]
    foods_col = db[FOODS_COLLECTION]

    demo_users = [
        {
            "full_name": "Aarav Sharma",
            "email": "customer@foodsync.io",
            "phone": "+1 (555) 201-4400",
            "hashed_password": hash_password("password123"),
            "role": UserRole.CUSTOMER.value,
            "vendor_name": None,
            "organization_name": "Meridian Multi-Sector Campus",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        },
        {
            "full_name": "Chef Elena Rostova",
            "email": "vendor@foodsync.io",
            "phone": "+1 (555) 892-3410",
            "hashed_password": hash_password("password123"),
            "role": UserRole.VENDOR.value,
            "vendor_name": "Verdant Kitchen",
            "organization_name": "Meridian Multi-Sector Campus",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        },
        {
            "full_name": "Marcus Vance",
            "email": "admin@foodsync.io",
            "phone": "+1 (555) 402-8810",
            "hashed_password": hash_password("password123"),
            "role": UserRole.ORGANIZATION_ADMIN.value,
            "vendor_name": None,
            "organization_name": "Meridian Multi-Sector Campus",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        },
    ]

    for user_doc in demo_users:
        await users_col.update_one(
            {"email": user_doc["email"]},
            {"$setOnInsert": user_doc},
            upsert=True,
        )

    vendor_user = await users_col.find_one({"email": "vendor@foodsync.io"})
    if vendor_user is None:
        return

    vendor_user_id = str(vendor_user["_id"])

    existing_vendor = await vendors_col.find_one({"owner_user_id": vendor_user_id})
    if existing_vendor is None:
        vendor_doc = {
            "owner_user_id": vendor_user_id,
            "store_name": "Verdant Kitchen",
            "owner_name": "Chef Elena Rostova",
            "description": "Chef-crafted Mediterranean bowls, plant-forward harvests, and dietitian-verified workday meals.",
            "cuisine": "Mediterranean & Harvest Bowls",
            "contact_email": "vendor@foodsync.io",
            "contact_phone": "+1 (555) 892-3410",
            "operating_hours": "Mon–Sun • 8:00 AM – 9:00 PM",
            "location": "TechPark Culinary Hub, Building 2, Suite 104",
            "is_accepting_orders": True,
            "approval_status": "Approved",
            "rating": 4.9,
            "created_at": now,
            "updated_at": now,
        }
        res = await vendors_col.insert_one(vendor_doc)
        vendor_id = str(res.inserted_id)
        store_name = vendor_doc["store_name"]
    else:
        vendor_id = str(existing_vendor["_id"])
        store_name = existing_vendor["store_name"]

    if await foods_col.count_documents({}) == 0:
        seed_foods = [
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Mediterranean Herb Chicken & Farro Bowl",
                "description": "Chargrilled herb chicken breast over warm farro, roasted tomatoes, feta, and lemon tahini.",
                "price": 11.50,
                "category": "Bowls",
                "is_veg": False,
                "prep_time": "12 min",
                "calories": 560,
                "protein": "42g",
                "dietary_tags": ["High-Protein", "Nut-Free"],
                "stock_quantity": 35,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
                "rating": 4.9,
                "created_at": now,
                "updated_at": now,
            },
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Miso-Glazed Tofu & Sesame Soba Bowl",
                "description": "Crispy organic tofu glazed in white miso with soba noodles, edamame, and pickled cabbage.",
                "price": 10.25,
                "category": "Bowls",
                "is_veg": True,
                "prep_time": "10 min",
                "calories": 490,
                "protein": "26g",
                "dietary_tags": ["Plant-Based", "Dairy-Free"],
                "stock_quantity": 28,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
                "rating": 4.8,
                "created_at": now,
                "updated_at": now,
            },
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Charred Avocado & Crispy Chickpea Caesar",
                "description": "Baby kale, charred avocado, spiced chickpeas, and aged parmesan yogurt dressing.",
                "price": 9.50,
                "category": "Salads",
                "is_veg": True,
                "prep_time": "8 min",
                "calories": 410,
                "protein": "18g",
                "dietary_tags": ["Vegetarian", "High-Fiber"],
                "stock_quantity": 22,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
                "rating": 4.7,
                "created_at": now,
                "updated_at": now,
            },
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Grilled Paneer & Roasted Pepper Wholegrain Wrap",
                "description": "Spiced cottage cheese, smoky bell peppers, baby spinach, and mint-yogurt drizzle.",
                "price": 8.75,
                "category": "Wraps",
                "is_veg": True,
                "prep_time": "9 min",
                "calories": 470,
                "protein": "24g",
                "dietary_tags": ["Vegetarian", "High-Protein"],
                "stock_quantity": 30,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
                "rating": 4.6,
                "created_at": now,
                "updated_at": now,
            },
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Herb-Roasted Salmon & Sweet Potato Mash",
                "description": "Wild Atlantic salmon fillet with whipped sweet potato and steamed broccolini.",
                "price": 13.75,
                "category": "Hot Meals",
                "is_veg": False,
                "prep_time": "15 min",
                "calories": 520,
                "protein": "38g",
                "dietary_tags": ["Gluten-Free", "Heart-Healthy"],
                "stock_quantity": 18,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
                "rating": 4.9,
                "created_at": now,
                "updated_at": now,
            },
            {
                "vendor_id": vendor_id,
                "vendor_user_id": vendor_user_id,
                "vendor_name": store_name,
                "name": "Matcha Almond & Chia Protein Smoothie",
                "description": "Ceremonial matcha blended with almond milk, chia seeds, banana, and plant protein.",
                "price": 6.50,
                "category": "Smoothies",
                "is_veg": True,
                "prep_time": "5 min",
                "calories": 290,
                "protein": "19g",
                "dietary_tags": ["Plant-Based", "Dairy-Free", "Gluten-Free"],
                "stock_quantity": 40,
                "is_available": True,
                "image_url": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80",
                "rating": 4.8,
                "created_at": now,
                "updated_at": now,
            },
        ]
        await foods_col.insert_many(seed_foods)
        logger.info("Seeded %d initial food items in MongoDB.", len(seed_foods))
