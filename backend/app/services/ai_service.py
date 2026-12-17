import asyncio
import json
import logging
import re
import urllib.error
import urllib.request
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import settings
from app.models.food import FOODS_COLLECTION, serialize_food
from app.schemas.ai import (
    AIRecommendationRequest,
    AIRecommendationResponse,
    AIRecommendedDish,
    DietaryFilter,
)

logger = logging.getLogger(__name__)

NON_VEG_KEYWORDS = (
    "chicken",
    "mutton",
    "fish",
    "prawn",
    "egg",
    "meat",
    "beef",
    "pork",
    "lamb",
    "seafood",
    "crab",
    "keema",
    "omelette",
    "non-veg",
    "non veg",
)
VEG_BEVERAGE_KEYWORDS = (
    "coffee",
    "kaapi",
    "tea",
    "chai",
    "juice",
    "lassi",
    "buttermilk",
    "milkshake",
    "smoothie",
    "lemonade",
    "soda",
    "rose milk",
    "badam milk",
)
SEARCH_STOP_WORDS = {
    "want",
    "need",
    "show",
    "give",
    "best",
    "good",
    "food",
    "dish",
    "dishes",
    "meal",
    "meals",
    "under",
    "with",
    "for",
    "and",
    "the",
    "please",
    "some",
    "like",
    "something",
    "find",
    "suggest",
    "recommend",
}


def _parse_int(value: str | int, default: int = 0) -> int:
    if isinstance(value, int):
        return value
    match = re.search(r"\d+", str(value or ""))
    return int(match.group()) if match else default


def _food_text(food: dict[str, Any]) -> str:
    tags = " ".join(food.get("dietary_tags", []))
    return f"{food.get('name', '')} {food.get('description', '')} {food.get('category', '')} {tags}".lower()


def _is_strictly_veg(food: dict[str, Any]) -> bool:
    """Enforce strict vegetarian check on both boolean flag and dish text."""
    if not bool(food.get("is_veg", False)):
        return False
    haystack = _food_text(food)
    return not any(word in haystack for word in NON_VEG_KEYWORDS)


def _is_strictly_non_veg(food: dict[str, Any]) -> bool:
    """Enforce strict non-vegetarian check and exclude vegetarian beverages."""
    if bool(food.get("is_veg", False)):
        return False
    haystack = _food_text(food)
    has_non_veg_marker = any(word in haystack for word in NON_VEG_KEYWORDS)
    category_lower = str(food.get("category", "")).lower()
    if not has_non_veg_marker:
        if "beverage" in category_lower or any(bev in haystack for bev in VEG_BEVERAGE_KEYWORDS):
            return False
        tags_lower = [str(t).lower() for t in food.get("dietary_tags", [])]
        if any(t in ("vegetarian", "veg", "pure veg") for t in tags_lower):
            return False
    return True


def _extract_search_tokens(prompt: str) -> list[str]:
    if not prompt or not prompt.strip():
        return []
    tokens = [t for t in re.split(r"\W+", prompt.lower()) if len(t) >= 3]
    return [t for t in tokens if t not in SEARCH_STOP_WORDS]


def _matches_search_tokens(food: dict[str, Any], tokens: list[str]) -> bool:
    if not tokens:
        return True
    haystack = f"{_food_text(food)} {food.get('vendor_name', '')}".lower()
    return any(tok in haystack for tok in tokens)


def _build_empty_summary(payload: AIRecommendationRequest) -> str:
    reasons: list[str] = []
    if payload.dietary == DietaryFilter.VEG:
        reasons.append("Vegetarian only")
    elif payload.dietary == DietaryFilter.NON_VEG:
        reasons.append("Non-Vegetarian only")
    if payload.category and payload.category.strip().lower() != "all":
        reasons.append(f"category '{payload.category.strip()}'")
    if payload.high_protein:
        reasons.append("High Protein (20g+)")
    if payload.quick_prep:
        reasons.append("Quick Prep (<= 10 min)")
    if payload.prompt.strip():
        reasons.append(f"search '{payload.prompt.strip()}'")

    filter_desc = ", ".join(reasons) if reasons else "selected filters"
    return (
        f"No available dishes in {payload.location} matched {filter_desc} "
        f"within ₹{payload.budget_inr:.0f}. Try relaxing your dietary filter, "
        f"increasing your budget, or changing your search query."
    )


def _score_candidate(food: dict[str, Any], payload: AIRecommendationRequest) -> float:
    score = float(food.get("rating", 4.5)) * 10.0
    protein_g = _parse_int(food.get("protein", "0g"), 0)
    prep_min = _parse_int(food.get("prep_time", "15 min"), 15)

    if payload.high_protein:
        score += protein_g * 1.2
    if payload.quick_prep:
        score += max(0, 20 - prep_min) * 1.5

    if payload.prompt.strip():
        tokens = [t for t in re.split(r"\W+", payload.prompt.lower()) if len(t) >= 3]
        text = f"{food.get('name', '')} {food.get('description', '')} {food.get('category', '')} {' '.join(food.get('dietary_tags', []))}".lower()
        for tok in tokens:
            if tok in text:
                score += 18.0

    return score


def _build_rule_reason(food: dict[str, Any], payload: AIRecommendationRequest) -> str:
    parts = [f"₹{food['price']:.0f} fits your ₹{payload.budget_inr:.0f} budget"]
    if food.get("is_veg"):
        parts.append("100% vegetarian")
    if payload.high_protein or _parse_int(food.get("protein", "0g")) >= 20:
        parts.append(f"{food.get('protein', '20g')} protein")
    if payload.quick_prep or _parse_int(food.get("prep_time", "15 min")) <= 10:
        parts.append(f"ready in {food.get('prep_time', '10 min')}")
    return " • ".join(parts)


def _call_gemini_sync(
    payload: AIRecommendationRequest,
    candidates: list[dict[str, Any]],
) -> dict[str, Any] | None:
    """Call Gemini REST API to rank & explain pre-filtered MongoDB dishes."""
    api_key = settings.GEMINI_API_KEY.strip()
    if not api_key or not candidates:
        return None

    compact_catalog = [
        {
            "id": c["id"],
            "name": c["name"],
            "vendor_name": c["vendor_name"],
            "category": c["category"],
            "price_inr": c["price"],
            "is_veg": c["is_veg"],
            "prep_time": c["prep_time"],
            "calories": c["calories"],
            "protein": c["protein"],
        }
        for c in candidates[:10]
    ]

    instruction = (
        "You are FoodSync's South Indian & Coimbatore meal advisor. "
        "Select up to {limit} dishes ONLY from the provided JSON catalog. "
        "Never invent dishes or prices. Respect dietary={dietary}, budget_inr={budget}, "
        "high_protein={hp}, quick_prep={qp}, and user note='{note}'. "
        "Return strict JSON with keys: "
        '"summary" (1 concise sentence mentioning Coimbatore/INR) and '
        '"picks" (array of objects with "id" and "reason" under 18 words).'
    ).format(
        limit=payload.limit,
        dietary=payload.dietary.value,
        budget=payload.budget_inr,
        hp=payload.high_protein,
        qp=payload.quick_prep,
        note=payload.prompt.strip(),
    )

    body = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"{instruction}\n\nCatalog:\n{json.dumps(compact_catalog)}",
                    }
                ]
            }
        ],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json",
        },
    }

    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{settings.AI_MODEL}:generateContent?key={api_key}"
    )
    req = urllib.request.Request(
        url,
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
        text = raw["candidates"][0]["content"]["parts"][0]["text"]
        parsed = json.loads(text)
        if isinstance(parsed, dict) and isinstance(parsed.get("picks"), list):
            return parsed
    except (urllib.error.URLError, KeyError, IndexError, ValueError, TimeoutError) as exc:
        logger.warning("Gemini AI call failed (%s); falling back to rule-based engine.", type(exc).__name__)
    return None


async def get_ai_recommendations(
    db: AsyncDatabase,
    payload: AIRecommendationRequest,
) -> AIRecommendationResponse:
    """Fetch available dishes from MongoDB Atlas, enforce strict filters, and rank with AI or rules."""
    query: dict[str, Any] = {
        "is_available": True,
        "stock_quantity": {"$gt": 0},
        "price": {"$lte": float(payload.budget_inr)},
    }

    if payload.dietary == DietaryFilter.VEG:
        query["is_veg"] = True
    elif payload.dietary == DietaryFilter.NON_VEG:
        query["is_veg"] = False

    if payload.category and payload.category.strip().lower() != "all":
        query["category"] = {"$regex": f"^{re.escape(payload.category.strip())}$", "$options": "i"}

    docs = await db[FOODS_COLLECTION].find(query).to_list(length=100)
    serialized = [serialize_food(d) for d in docs]

    # Strict post-query enforcement
    search_tokens = _extract_search_tokens(payload.prompt)
    filtered: list[dict[str, Any]] = []
    for item in serialized:
        if payload.dietary == DietaryFilter.VEG and not _is_strictly_veg(item):
            continue
        if payload.dietary == DietaryFilter.NON_VEG and not _is_strictly_non_veg(item):
            continue
        if payload.high_protein:
            protein_g = _parse_int(item.get("protein", "0g"), 0)
            tags = [t.lower() for t in item.get("dietary_tags", [])]
            if protein_g < 20 and "high-protein" not in tags:
                continue
        if payload.quick_prep:
            prep_min = _parse_int(item.get("prep_time", "15 min"), 15)
            if prep_min > 10:
                continue
        if not _matches_search_tokens(item, search_tokens):
            continue
        filtered.append(item)

    filtered.sort(key=lambda f: _score_candidate(f, payload), reverse=True)

    if not filtered:
        return AIRecommendationResponse(
            mode="ai" if settings.GEMINI_API_KEY.strip() else "rule_based",
            provider_label=(
                "Gemini AI • MongoDB Atlas Catalog"
                if settings.GEMINI_API_KEY.strip()
                else "Rule-Based Engine (No AI Key Configured) • MongoDB Atlas"
            ),
            summary=_build_empty_summary(payload),
            location=payload.location,
            budget_inr=float(payload.budget_inr),
            recommendations=[],
        )

    ai_result = None
    if settings.GEMINI_API_KEY.strip():
        ai_result = await asyncio.to_thread(_call_gemini_sync, payload, filtered)

    if ai_result is not None:
        by_id = {c["id"]: c for c in filtered}
        picked_dishes: list[AIRecommendedDish] = []
        for pick in ai_result["picks"]:
            fid = str(pick.get("id", ""))
            if fid in by_id and not any(d.id == fid for d in picked_dishes):
                dish = by_id[fid]
                picked_dishes.append(
                    AIRecommendedDish(
                        **{k: v for k, v in dish.items() if k in AIRecommendedDish.model_fields},
                        reason=str(pick.get("reason") or _build_rule_reason(dish, payload)),
                    )
                )
        if picked_dishes:
            return AIRecommendationResponse(
                mode="ai",
                provider_label="Gemini AI • MongoDB Atlas Catalog",
                summary=str(
                    ai_result.get("summary")
                    or f"Matched {len(picked_dishes)} live dishes in {payload.location} under ₹{payload.budget_inr:.0f}."
                ),
                location=payload.location,
                budget_inr=float(payload.budget_inr),
                recommendations=picked_dishes[: payload.limit],
            )

    # Transparent rule-based fallback using live MongoDB Atlas records
    top = filtered[: payload.limit]
    recommendations = [
        AIRecommendedDish(
            **{k: v for k, v in dish.items() if k in AIRecommendedDish.model_fields},
            reason=_build_rule_reason(dish, payload),
        )
        for dish in top
    ]

    return AIRecommendationResponse(
        mode="rule_based",
        provider_label="Rule-Based Engine (No AI Key Configured) • MongoDB Atlas",
        summary=(
            f"Found {len(recommendations)} available dish(es) from MongoDB Atlas for "
            f"{payload.location} within ₹{payload.budget_inr:.0f}."
        ),
        location=payload.location,
        budget_inr=float(payload.budget_inr),
        recommendations=recommendations,
    )
