from datetime import datetime, timezone
import logging

from pymongo.asynchronous.database import AsyncDatabase

from app.core.security import hash_password
from app.models.food import FOODS_COLLECTION
from app.models.user import USERS_COLLECTION, UserRole
from app.models.vendor import VENDORS_COLLECTION

logger = logging.getLogger(__name__)

LEGACY_SEED_FOOD_NAMES = [
    "Mediterranean Herb Chicken & Farro Bowl",
    "Miso-Glazed Tofu & Sesame Soba Bowl",
    "Charred Avocado & Crispy Chickpea Caesar",
    "Grilled Paneer & Roasted Pepper Wholegrain Wrap",
    "Herb-Roasted Salmon & Sweet Potato Mash",
    "Matcha Almond & Chia Protein Smoothie",
]

SOUTH_INDIAN_CATALOG = [
    {
        "name": "Idli (2 Pcs)",
        "description": "Soft, fluffy steamed rice and urad dal cakes served hot with sambar and three fresh chutneys.",
        "price": 50.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "8 min",
        "calories": 210,
        "protein": "7g",
        "dietary_tags": ["Vegetarian", "Gluten-Free", "Steamed"],
        "stock_quantity": 60,
        "image_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Sambar Idli",
        "description": "Two pillowy idlis drenched in aromatic Coimbatore-style vegetable sambar, topped with pure ghee and coriander.",
        "price": 70.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "8 min",
        "calories": 280,
        "protein": "9g",
        "dietary_tags": ["Vegetarian", "Comfort Food"],
        "stock_quantity": 50,
        "image_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Mini Idli (14 Pcs)",
        "description": "Bite-sized button idlis soaked in hot tiffin sambar, finished with tempered mustard, curry leaves, and ghee.",
        "price": 85.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 320,
        "protein": "10g",
        "dietary_tags": ["Vegetarian", "Kids Favorite"],
        "stock_quantity": 45,
        "image_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Plain Dosa",
        "description": "Golden crispy fermented rice-lentil crepe roasted to perfection, served with coconut chutney and sambar.",
        "price": 75.0,
        "category": "Dosa & Roast",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 290,
        "protein": "8g",
        "dietary_tags": ["Vegetarian", "Crispy"],
        "stock_quantity": 50,
        "image_url": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
        "rating": 4.7,
    },
    {
        "name": "Masala Dosa",
        "description": "Crispy golden dosa stuffed with spiced potato-onion masala, served with fresh coconut chutney, tomato chutney, and sambar.",
        "price": 95.0,
        "category": "Dosa & Roast",
        "is_veg": True,
        "prep_time": "12 min",
        "calories": 390,
        "protein": "10g",
        "dietary_tags": ["Vegetarian", "Bestseller"],
        "stock_quantity": 55,
        "image_url": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Ghee Roast",
        "description": "Paper-thin, extra-crisp cone roast generously brushed with aromatic farm ghee, paired with classic chutneys.",
        "price": 120.0,
        "category": "Dosa & Roast",
        "is_veg": True,
        "prep_time": "12 min",
        "calories": 440,
        "protein": "9g",
        "dietary_tags": ["Vegetarian", "Ghee Special"],
        "stock_quantity": 40,
        "image_url": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Podi Dosa",
        "description": "Crispy dosa coated with roasted idli milagai podi spice blend and gingelly oil for a bold Tamil Nadu kick.",
        "price": 110.0,
        "category": "Dosa & Roast",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 380,
        "protein": "11g",
        "dietary_tags": ["Vegetarian", "Spicy"],
        "stock_quantity": 35,
        "image_url": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Pongal",
        "description": "Traditional warm rice and moong dal porridge tempered with black pepper, cumin, cashews, and curry leaves.",
        "price": 75.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 360,
        "protein": "11g",
        "dietary_tags": ["Vegetarian", "Morning Classic"],
        "stock_quantity": 40,
        "image_url": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
        "rating": 4.7,
    },
    {
        "name": "Ven Pongal",
        "description": "Rich Kovai-style ghee Ven Pongal with whole peppercorns, roasted cashews, served with brinjal gothsu and sambar.",
        "price": 85.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 410,
        "protein": "12g",
        "dietary_tags": ["Vegetarian", "Ghee Special"],
        "stock_quantity": 42,
        "image_url": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Poori Masala",
        "description": "Three puffed whole-wheat pooris served with mild, comforting potato-onion masala curry.",
        "price": 90.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "12 min",
        "calories": 460,
        "protein": "10g",
        "dietary_tags": ["Vegetarian", "Hearty"],
        "stock_quantity": 38,
        "image_url": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Vada (2 Pcs)",
        "description": "Crispy golden urad dal medu vadas with cracked black pepper and curry leaves, served with coconut chutney.",
        "price": 45.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "8 min",
        "calories": 240,
        "protein": "8g",
        "dietary_tags": ["Vegetarian", "Crispy Snack"],
        "stock_quantity": 65,
        "image_url": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Sambar Vada",
        "description": "Crunchy medu vadas soaked in hot, tangy tiffin sambar and garnished with fresh coriander.",
        "price": 65.0,
        "category": "Tiffin & Idli",
        "is_veg": True,
        "prep_time": "8 min",
        "calories": 270,
        "protein": "9g",
        "dietary_tags": ["Vegetarian", "Bestseller"],
        "stock_quantity": 45,
        "image_url": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "South Indian Meals",
        "description": "Full traditional banana-leaf style thali with steamed rice, sambar, rasam, kara kuzhambu, kootu, poriyal, curd, appalam, and payasam.",
        "price": 160.0,
        "category": "Meals & Rice",
        "is_veg": True,
        "prep_time": "15 min",
        "calories": 720,
        "protein": "20g",
        "dietary_tags": ["Vegetarian", "Full Thali"],
        "stock_quantity": 50,
        "image_url": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Mini Meals",
        "description": "Balanced workday lunch box with variety rice, sambar rice, curd rice, poriyal, appalam, and sweet.",
        "price": 120.0,
        "category": "Meals & Rice",
        "is_veg": True,
        "prep_time": "12 min",
        "calories": 540,
        "protein": "15g",
        "dietary_tags": ["Vegetarian", "Office Lunch"],
        "stock_quantity": 55,
        "image_url": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Lemon Rice",
        "description": "Fragrant turmeric-lemon rice tempered with mustard seeds, chana dal, peanuts, and fresh curry leaves.",
        "price": 75.0,
        "category": "Meals & Rice",
        "is_veg": True,
        "prep_time": "8 min",
        "calories": 380,
        "protein": "8g",
        "dietary_tags": ["Vegetarian", "Quick Meal"],
        "stock_quantity": 40,
        "image_url": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80",
        "rating": 4.6,
    },
    {
        "name": "Curd Rice",
        "description": "Cooling creamy yogurt rice tempered with ginger, green chillies, pomegranate pearls, and mustard seeds.",
        "price": 70.0,
        "category": "Meals & Rice",
        "is_veg": True,
        "prep_time": "6 min",
        "calories": 330,
        "protein": "10g",
        "dietary_tags": ["Vegetarian", "Probiotic"],
        "stock_quantity": 50,
        "image_url": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Tomato Rice",
        "description": "Spiced Kongu-style thakkali sadam slow-cooked with ripe tomatoes, shallots, fennel, and mint.",
        "price": 80.0,
        "category": "Meals & Rice",
        "is_veg": True,
        "prep_time": "10 min",
        "calories": 400,
        "protein": "9g",
        "dietary_tags": ["Vegetarian", "Kongu Special"],
        "stock_quantity": 35,
        "image_url": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80",
        "rating": 4.7,
    },
    {
        "name": "Chicken Biryani",
        "description": "Aromatic seeraga samba Kongu-style chicken biryani slow-dummed with whole spices, served with raita and brinjal curry.",
        "price": 240.0,
        "category": "Biryani & Non-Veg",
        "is_veg": False,
        "prep_time": "18 min",
        "calories": 690,
        "protein": "36g",
        "dietary_tags": ["High-Protein", "Seeraga Samba"],
        "stock_quantity": 40,
        "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Mutton Biryani",
        "description": "Tender bone-in mutton cooked with fragrant seeraga samba rice, saffron, and freshly ground Kovai masala.",
        "price": 320.0,
        "category": "Biryani & Non-Veg",
        "is_veg": False,
        "prep_time": "20 min",
        "calories": 760,
        "protein": "42g",
        "dietary_tags": ["High-Protein", "Chef Special"],
        "stock_quantity": 25,
        "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Chicken 65",
        "description": "Crispy South Indian spiced boneless chicken bites tossed with fried curry leaves, green chillies, and lemon.",
        "price": 190.0,
        "category": "Biryani & Non-Veg",
        "is_veg": False,
        "prep_time": "14 min",
        "calories": 480,
        "protein": "32g",
        "dietary_tags": ["High-Protein", "Spicy Starter"],
        "stock_quantity": 35,
        "image_url": "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Parotta (2 Pcs)",
        "description": "Flaky, layered Madurai-style maida parottas served hot with rich vegetable or chicken salna.",
        "price": 70.0,
        "category": "Parotta & Sides",
        "is_veg": True,
        "prep_time": "12 min",
        "calories": 450,
        "protein": "11g",
        "dietary_tags": ["Vegetarian", "Evening Favorite"],
        "stock_quantity": 50,
        "image_url": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
        "rating": 4.8,
    },
    {
        "name": "Kothu Parotta",
        "description": "Minced flaky parotta sizzled on a hot iron tawa with spicy salna, onions, curry leaves, and egg or veg.",
        "price": 160.0,
        "category": "Parotta & Sides",
        "is_veg": False,
        "prep_time": "15 min",
        "calories": 620,
        "protein": "22g",
        "dietary_tags": ["Street Classic", "Spicy"],
        "stock_quantity": 35,
        "image_url": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Filter Coffee",
        "description": "Authentic frothy Kumbakonam degree filter kaapi brewed in brass davara-tumbler with farm-fresh milk.",
        "price": 40.0,
        "category": "Beverages",
        "is_veg": True,
        "prep_time": "5 min",
        "calories": 110,
        "protein": "4g",
        "dietary_tags": ["Vegetarian", "Degree Kaapi"],
        "stock_quantity": 80,
        "image_url": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
        "rating": 4.9,
    },
    {
        "name": "Fresh Juices (Watermelon / Lime)",
        "description": "Chilled cold-pressed seasonal watermelon, mosambi, or mint-lemonade with zero artificial syrups.",
        "price": 70.0,
        "category": "Beverages",
        "is_veg": True,
        "prep_time": "5 min",
        "calories": 130,
        "protein": "2g",
        "dietary_tags": ["Vegetarian", "Refreshing"],
        "stock_quantity": 60,
        "image_url": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80",
        "rating": 4.7,
    },
]


async def seed_initial_data(db: AsyncDatabase) -> None:
    """Idempotently seed Coimbatore demo users, vendor, and South Indian INR menu items."""
    now = datetime.now(timezone.utc)
    users_col = db[USERS_COLLECTION]
    vendors_col = db[VENDORS_COLLECTION]
    foods_col = db[FOODS_COLLECTION]

    demo_users = [
        {
            "full_name": "Karthik Subramanian",
            "email": "customer@foodsync.io",
            "phone": "+91 98422 11223",
            "hashed_password": hash_password("password123"),
            "role": UserRole.CUSTOMER.value,
            "vendor_name": None,
            "organization_name": "Kovai Multi-Sector Hub, Coimbatore",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        },
        {
            "full_name": "Chef Meenakshi Sundaram",
            "email": "vendor@foodsync.io",
            "phone": "+91 98422 41025",
            "hashed_password": hash_password("password123"),
            "role": UserRole.VENDOR.value,
            "vendor_name": "Kovai Spice Kitchen",
            "organization_name": "Kovai Multi-Sector Hub, Coimbatore",
            "is_active": True,
            "created_at": now,
            "updated_at": now,
        },
        {
            "full_name": "Aravind Krishnan",
            "email": "admin@foodsync.io",
            "phone": "+91 98422 88990",
            "hashed_password": hash_password("password123"),
            "role": UserRole.ORGANIZATION_ADMIN.value,
            "vendor_name": None,
            "organization_name": "Kovai Multi-Sector Hub, Coimbatore",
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
            "store_name": "Kovai Spice Kitchen",
            "owner_name": "Chef Meenakshi Sundaram",
            "description": "Authentic Coimbatore South Indian tiffin, traditional banana-leaf meals, and Kongu biryani.",
            "cuisine": "South Indian & Kongu Cuisine",
            "contact_email": "vendor@foodsync.io",
            "contact_phone": "+91 98422 41025",
            "operating_hours": "Mon–Sun • 6:30 AM – 10:30 PM",
            "location": "RS Puram, Coimbatore, Tamil Nadu",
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
        existing_location = str(existing_vendor.get("location", ""))
        # Upgrade legacy demo vendor location/name if still using old seed or TechPark
        if existing_vendor.get("store_name") == "Verdant Kitchen" or "techpark" in existing_location.lower() or not existing_location.strip():
            store_name = "Kovai Spice Kitchen" if existing_vendor.get("store_name") == "Verdant Kitchen" else store_name
            await vendors_col.update_one(
                {"_id": existing_vendor["_id"]},
                {
                    "$set": {
                        "store_name": store_name,
                        "owner_name": "Chef Meenakshi Sundaram",
                        "cuisine": "South Indian & Kongu Cuisine",
                        "description": "Authentic Coimbatore South Indian tiffin, traditional banana-leaf meals, and Kongu biryani.",
                        "contact_phone": "+91 98422 41025",
                        "location": "RS Puram, Coimbatore, Tamil Nadu",
                        "updated_at": now,
                    }
                },
            )
            await users_col.update_one(
                {"_id": vendor_user["_id"]},
                {"$set": {"vendor_name": store_name}},
            )

    # Migrate any remaining TechPark Building 4 locations in vendors/users to Coimbatore
    await vendors_col.update_many(
        {"location": {"$regex": "techpark", "$options": "i"}},
        {"$set": {"location": "Coimbatore, Tamil Nadu", "updated_at": now}},
    )
    await users_col.update_many(
        {"organization_name": {"$regex": "techpark", "$options": "i"}},
        {"$set": {"organization_name": "Coimbatore, Tamil Nadu"}},
    )

    # Remove only legacy international seed dishes (preserving any custom user-created dishes)
    await foods_col.delete_many({"name": {"$in": LEGACY_SEED_FOOD_NAMES}})

    # Idempotently seed each South Indian dish if not already present for this vendor
    inserted_count = 0
    for item in SOUTH_INDIAN_CATALOG:
        exists = await foods_col.find_one(
            {"vendor_user_id": vendor_user_id, "name": item["name"]}
        )
        if exists is None:
            await foods_col.insert_one(
                {
                    "vendor_id": vendor_id,
                    "vendor_user_id": vendor_user_id,
                    "vendor_name": store_name,
                    "name": item["name"],
                    "description": item["description"],
                    "price": item["price"],
                    "category": item["category"],
                    "is_veg": item["is_veg"],
                    "prep_time": item["prep_time"],
                    "calories": item["calories"],
                    "protein": item["protein"],
                    "dietary_tags": item["dietary_tags"],
                    "stock_quantity": item["stock_quantity"],
                    "is_available": True,
                    "image_url": item["image_url"],
                    "rating": item["rating"],
                    "created_at": now,
                    "updated_at": now,
                }
            )
            inserted_count += 1

    if inserted_count > 0:
        logger.info("Seeded %d South Indian INR food items in MongoDB.", inserted_count)
