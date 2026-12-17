import { useState, useEffect } from 'react'
import { SlidersHorizontal, Search, AlertCircle, ArrowUpDown } from 'lucide-react'
import { FOOD_CATEGORIES } from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { FoodCard } from '../../components/dashboard/FoodCard'
import { FoodDetailModal } from '../../components/dashboard/FoodDetailModal'
import { formatINR } from '../../utils/currency'

const BUDGET_FILTERS = [
  { label: 'Any Price', max: Infinity },
  { label: 'Under ₹100', max: 100 },
  { label: 'Under ₹150', max: 150 },
  { label: 'Under ₹250', max: 250 },
]

const TYPE_FILTERS = ['All', 'Veg', 'Non-Veg']

const SORT_OPTIONS = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'price_asc', label: 'Price: Low to High' },
  { id: 'price_desc', label: 'Price: High to Low' },
  { id: 'rating_desc', label: 'Rating: High to Low' },
]

export function ExploreFoodView({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  addedIds,
}) {
  const { menuItems, foodsLoading, foodsError, fetchFoods } = useFoodSync()
  const [foodType, setFoodType] = useState('All')
  const [budgetMax, setBudgetMax] = useState(Infinity)
  const [sortBy, setSortBy] = useState('relevance')
  const [selectedFood, setSelectedFood] = useState(null)
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    fetchFoods({
      search: searchQuery.trim() || undefined,
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      is_veg: foodType === 'Veg' ? true : foodType === 'Non-Veg' ? false : undefined,
      max_price: Number.isFinite(budgetMax) ? budgetMax : undefined,
      available_only: true,
    })
  }, [searchQuery, selectedCategory, foodType, budgetMax, fetchFoods])

  const filteredItems = menuItems
    .filter((item) => {
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.vendor || '').toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory

      const matchesType =
        foodType === 'All' ||
        (foodType === 'Veg' && item.isVeg) ||
        (foodType === 'Non-Veg' && !item.isVeg)

      const matchesBudget = item.price <= budgetMax

      return matchesSearch && matchesCategory && matchesType && matchesBudget
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price
      if (sortBy === 'price_desc') return b.price - a.price
      if (sortBy === 'rating_desc') return (b.rating || 0) - (a.rating || 0)
      return 0
    })

  const suggestions =
    searchQuery.trim().length > 0
      ? menuItems
          .filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
          .slice(0, 4)
      : []

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#282C3F]">
            Explore Food
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Discover freshly prepared dishes—click any card for full nutrition &amp; details.
          </p>
        </div>

        {/* Search with suggestions */}
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#686B78]" />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onChange={(e) => {
              onSearchChange(e.target.value)
              setShowSuggestions(true)
            }}
            placeholder="Search Idli, Dosa, Biryani, or kitchens..."
            className="w-full rounded-xl border border-[#E9E9EB] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#282C3F] placeholder:text-[#93959F] focus:border-[#FC8019] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/20"
          />

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute right-0 left-0 z-20 mt-1.5 overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white shadow-xl">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onMouseDown={() => {
                    onSearchChange(s.name)
                    setShowSuggestions(false)
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs hover:bg-[#FFF3E8] cursor-pointer"
                >
                  <span className="font-semibold text-[#282C3F] truncate">{s.name}</span>
                  <span className="ml-2 font-bold text-[#FC8019]">{formatINR(s.price)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {FOOD_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FC8019] text-white shadow-xs'
                    : 'bg-[#F8F8F8] text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E9EB] pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686B78] mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#FC8019]" />
              Dietary:
            </span>
            {TYPE_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFoodType(type)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  foodType === type
                    ? 'bg-[#282C3F] text-white'
                    : 'border border-[#E9E9EB] bg-white text-[#282C3F] hover:border-[#FC8019]/50'
                }`}
              >
                {type}
              </button>
            ))}

            <div className="ml-0 sm:ml-2 flex flex-wrap items-center gap-1.5">
              {BUDGET_FILTERS.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => setBudgetMax(b.max)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    budgetMax === b.max
                      ? 'bg-[#FFF3E8] text-[#FC8019] border border-[#FC8019]/40'
                      : 'border border-[#E9E9EB] bg-white text-[#686B78] hover:text-[#282C3F]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#686B78]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort dishes"
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#282C3F] focus:border-[#FC8019] focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {foodsError && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#E23744]/25 bg-rose-50/70 p-4 text-xs font-medium text-[#E23744]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{foodsError}</span>
        </div>
      )}

      {foodsLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-2xl border border-[#E9E9EB] bg-white p-4"
            >
              <div className="h-44 rounded-xl bg-[#F8F8F8]" />
              <div className="mt-4 h-4 w-2/3 rounded bg-[#F8F8F8]" />
              <div className="mt-2 h-3 w-1/2 rounded bg-[#F8F8F8]" />
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-[#282C3F]">No matching dishes found</p>
          <p className="mt-1 text-xs text-[#686B78]">
            Try widening your price filter, clearing search, or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              onSelect={setSelectedFood}
              isAdded={addedIds.includes(item.id)}
            />
          ))}
        </div>
      )}

      <FoodDetailModal
        item={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  )
}
