import { useState, useEffect, useCallback } from 'react'
import {
  Bot,
  Sparkles,
  IndianRupee,
  Send,
  Clock,
  Flame,
  AlertCircle,
  RefreshCw,
  Plus,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { FOOD_CATEGORIES } from '../../data/customerDashboardData'
import { aiApi } from '../../services/api'
import { normalizeFoodFromApi } from '../../context/FoodSyncContext'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { formatINR } from '../../utils/currency'

const DIETARY_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg Only' },
  { id: 'non_veg', label: 'Non-Veg' },
]

export function AiAssistantView({
  onAddToCart,
  selectedLocation = 'RS Puram, Coimbatore, Tamil Nadu',
}) {
  const [budget, setBudget] = useState('150')
  const [dietary, setDietary] = useState('veg')
  const [highProtein, setHighProtein] = useState(false)
  const [quickPrep, setQuickPrep] = useState(false)
  const [category, setCategory] = useState('All')
  const [prompt, setPrompt] = useState('')
  const [submittedPrompt, setSubmittedPrompt] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const numericBudget = Math.max(20, Number(budget) || 150)

  const fetchRecommendations = useCallback(
    async (promptText = submittedPrompt) => {
      setLoading(true)
      setError('')
      try {
        const data = await aiApi.recommend({
          budget_inr: numericBudget,
          dietary,
          high_protein: highProtein,
          quick_prep: quickPrep,
          category: category !== 'All' ? category : null,
          prompt: promptText,
          location: selectedLocation,
          limit: 6,
        })
        setResult(data)
      } catch (err) {
        setError(err.message || 'Unable to fetch AI recommendations right now.')
      } finally {
        setLoading(false)
      }
    },
    [numericBudget, dietary, highProtein, quickPrep, category, selectedLocation, submittedPrompt]
  )

  useEffect(() => {
    fetchRecommendations(submittedPrompt)
  }, [fetchRecommendations, submittedPrompt])

  function handlePromptSubmit(e) {
    e.preventDefault()
    setSubmittedPrompt(prompt.trim())
  }

  function handleClearFilters() {
    setBudget('150')
    setDietary('all')
    setHighProtein(false)
    setQuickPrep(false)
    setCategory('All')
    setPrompt('')
    setSubmittedPrompt('')
  }

  const hasActiveFilters =
    dietary !== 'all' ||
    category !== 'All' ||
    highProtein ||
    quickPrep ||
    Boolean(submittedPrompt) ||
    numericBudget !== 150

  const recommendations = result?.recommendations || []
  const isAiMode = result?.mode === 'ai'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">
              AI Food Assistant
            </h1>
            <Badge tone={isAiMode ? 'orange' : 'emerald'}>
              {isAiMode ? 'AI Powered • MongoDB Atlas' : 'Rule-Based • Live MongoDB'}
            </Badge>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#686B78]">
            <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
            <span>
              Personalized South Indian &amp; multi-sector meal suggestions for {selectedLocation}
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Filters & Controls Panel */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-xs space-y-5 h-fit">
          <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-3">
            <span className="text-xs font-bold uppercase tracking-wide text-[#282C3F]">
              Meal Filters
            </span>
            <button
              type="button"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#FC8019] transition-colors hover:bg-[#FFF3E8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          </div>

          <div>
            <label
              htmlFor="ai-budget"
              className="block text-xs font-bold uppercase tracking-wide text-[#282C3F]"
            >
              Budget (INR)
            </label>
            <div className="relative mt-2">
              <IndianRupee className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#686B78]" />
              <input
                id="ai-budget"
                type="number"
                min={20}
                max={5000}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-[#E9E9EB] py-2.5 pr-3 pl-9 text-sm font-bold text-[#282C3F] focus:border-[#FC8019] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/20"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wide text-[#282C3F]">
              Dietary Preference
            </span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {DIETARY_OPTIONS.map((opt) => {
                const active = dietary === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietary(opt.id)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'border-[#FC8019] bg-[#FFF3E8] text-[#FC8019]'
                        : 'border-[#E9E9EB] bg-white text-[#686B78] hover:border-[#FC8019]/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="ai-category"
              className="block text-xs font-bold uppercase tracking-wide text-[#282C3F]"
            >
              Food Category
            </label>
            <select
              id="ai-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E9E9EB] bg-white px-3 py-2.5 text-sm font-semibold text-[#282C3F] focus:border-[#FC8019] focus:outline-none"
            >
              {FOOD_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5 border-t border-[#E9E9EB] pt-4">
            <span className="block text-xs font-bold uppercase tracking-wide text-[#282C3F]">
              Nutrition &amp; Speed Filters
            </span>
            <label className="flex items-center justify-between rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-xs font-semibold text-[#282C3F] cursor-pointer hover:bg-[#F8F8F8]">
              <span>High Protein (20g+)</span>
              <input
                type="checkbox"
                checked={highProtein}
                onChange={(e) => setHighProtein(e.target.checked)}
                className="h-4 w-4 rounded border-[#E9E9EB] text-[#FC8019]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-xs font-semibold text-[#282C3F] cursor-pointer hover:bg-[#F8F8F8]">
              <span>Quick Preparation (≤ 10 min)</span>
              <input
                type="checkbox"
                checked={quickPrep}
                onChange={(e) => setQuickPrep(e.target.checked)}
                className="h-4 w-4 rounded border-[#E9E9EB] text-[#FC8019]"
              />
            </label>
          </div>
        </div>

        {/* Live AI Assistant Panel */}
        <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-2xl border border-[#282C3F]/10 bg-[#1C1F2B] text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019]/20 text-[#FC8019]">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">FoodSync Meal Advisor</p>
                <p className="text-[11px] text-[#93959F]">
                  {result?.provider_label || 'Connected to MongoDB Atlas Catalog'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1BA672]/20 px-3 py-1 text-[11px] font-semibold text-[#1BA672]">
              <Sparkles className="h-3 w-3" />
              {isAiMode ? 'Live AI' : 'Live Catalog'}
            </span>
          </div>

          <div className="flex-1 space-y-5 p-6">
            {/* Active query summary bubble */}
            <div className="ml-auto max-w-lg rounded-2xl rounded-tr-sm bg-[#FC8019] px-4 py-3 text-sm font-medium">
              Show{' '}
              <strong>
                {DIETARY_OPTIONS.find((d) => d.id === dietary)?.label}
              </strong>{' '}
              {category !== 'All' ? `${category} ` : ''}
              dishes under <strong>{formatINR(numericBudget)}</strong>
              {highProtein ? ' • High Protein' : ''}
              {quickPrep ? ' • Quick Prep' : ''}
              {submittedPrompt ? ` — "${submittedPrompt}"` : ''}.
            </div>

            {/* Results / Loading / Error / Empty */}
            <div className="rounded-2xl border border-white/10 bg-[#282C3F] p-5 space-y-4">
              {loading ? (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FC8019]">
                    Finding best available dishes from MongoDB...
                  </p>
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-20 animate-pulse rounded-xl bg-white/10"
                    />
                  ))}
                </div>
              ) : error ? (
                <div className="flex flex-col items-start gap-3 rounded-xl border border-[#E23744]/40 bg-[#E23744]/10 p-4 text-xs text-rose-200">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="h-4 w-4 text-[#E23744]" />
                    <span>{error}</span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => fetchRecommendations(submittedPrompt)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry
                  </Button>
                </div>
              ) : recommendations.length === 0 ? (
                <div className="py-5 px-3 text-center space-y-3">
                  <p className="text-sm font-bold text-white">No matching dishes found</p>
                  <p className="mx-auto max-w-md text-xs leading-relaxed text-[#D4D5D9]">
                    {result?.summary ||
                      `No available dishes matched your current filters within ${formatINR(numericBudget)}. Try relaxing your dietary filter, increasing your budget, or changing your search query.`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {dietary !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setDietary('all')}
                        className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                      >
                        Show All Dietary
                      </button>
                    )}
                    {numericBudget < 250 && (
                      <button
                        type="button"
                        onClick={() => setBudget('250')}
                        className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                      >
                        Increase Budget to ₹250
                      </button>
                    )}
                    <Button variant="primary" size="sm" onClick={handleClearFilters}>
                      <RotateCcw className="h-3.5 w-3.5" />
                      Clear Filters
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1BA672]">
                      {recommendations.length} Available Dish(es) Matched
                    </p>
                  </div>
                  {result?.summary && (
                    <p className="text-xs leading-relaxed text-[#D4D5D9]">{result.summary}</p>
                  )}

                  <div className="space-y-3">
                    {recommendations.map((meal) => (
                      <div
                        key={meal.id}
                        className="flex flex-col justify-between gap-3.5 rounded-2xl border border-white/10 bg-[#1C1F2B] p-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <img
                            src={meal.image_url}
                            alt={meal.name}
                            onError={(e) => {
                              e.currentTarget.src = '/images/hero-meals.jpg'
                            }}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-xs border ${
                                  meal.is_veg ? 'border-[#1BA672]' : 'border-[#E23744]'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    meal.is_veg ? 'bg-[#1BA672]' : 'bg-[#E23744]'
                                  }`}
                                />
                              </span>
                              <p className="truncate text-sm font-bold text-white">{meal.name}</p>
                            </div>
                            <p className="text-xs text-[#D4D5D9] line-clamp-1">
                              {meal.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#93959F]">
                              <span className="font-semibold text-[#FC8019]">
                                {meal.vendor_name}
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {meal.prep_time}
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Flame className="h-3 w-3" />
                                {meal.calories} kcal
                              </span>
                              <span>•</span>
                              <span>{meal.protein} protein</span>
                            </div>
                            {meal.reason && (
                              <p className="text-[11px] font-medium text-[#1BA672]">
                                {meal.reason}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 self-end sm:self-center shrink-0">
                          <span className="font-display text-base font-extrabold text-white">
                            {formatINR(meal.price)}
                          </span>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => onAddToCart(normalizeFoodFromApi(meal))}
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Prompt Input */}
          <form
            onSubmit={handlePromptSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#282C3F]/70 px-4 py-3"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask e.g. crispy dosa with filter coffee, or light curd rice..."
              className="flex-1 rounded-xl border border-white/15 bg-[#1C1F2B] px-3.5 py-2.5 text-xs text-white placeholder:text-[#93959F] focus:border-[#FC8019] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Get recommendations"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#FC8019] px-3.5 text-xs font-bold text-white hover:bg-[#E56E0C] cursor-pointer disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              Ask
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
