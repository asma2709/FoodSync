import { useState, useEffect } from 'react'
import { SlidersHorizontal, Search, AlertCircle } from 'lucide-react'
import { FOOD_CATEGORIES } from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { FoodCard } from '../../components/dashboard/FoodCard'

const BUDGET_FILTERS = [
  { label: 'Any Budget', max: Infinity },
  { label: 'Under $10', max: 10 },
  { label: 'Under $12', max: 12 },
  { label: 'Under $15', max: 15 },
]

const TYPE_FILTERS = ['All', 'Veg', 'Non-Veg']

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

  useEffect(() => {
    fetchFoods({
      search: searchQuery.trim() || undefined,
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      is_veg: foodType === 'Veg' ? true : foodType === 'Non-Veg' ? false : undefined,
      max_price: Number.isFinite(budgetMax) ? budgetMax : undefined,
      available_only: true,
    })
  }, [searchQuery, selectedCategory, foodType, budgetMax, fetchFoods])

  const filteredItems = menuItems.filter((item) => {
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Explore Food</h1>
          <p className="mt-1 text-sm text-slate-600">
            Filter curated meals by category, dietary type, and budget.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by dish or vendor..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-4">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2">
          {FOOD_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Food Type & Budget */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Type:
            </span>
            {TYPE_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFoodType(type)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  foodType === type
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">Budget:</span>
            {BUDGET_FILTERS.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setBudgetMax(b.max)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  budgetMax === b.max
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-300'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results grid */}
      {foodsError && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{foodsError}</span>
        </div>
      )}

      {foodsLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="h-40 rounded-xl bg-slate-100" />
              <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-slate-900">No matching dishes found</p>
          <p className="mt-1 text-xs text-slate-500">
            Try widening your budget or switching the category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              isAdded={addedIds.includes(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
