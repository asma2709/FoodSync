import { useState } from 'react'
import { Bot, Sparkles, IndianRupee, Info, Send } from 'lucide-react'
import { AI_PREFERENCES } from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { formatINR } from '../../utils/currency'

export function AiAssistantView({ onAddToCart }) {
  const { menuItems } = useFoodSync()
  const [budget, setBudget] = useState('150')
  const [selectedPref, setSelectedPref] = useState(AI_PREFERENCES[0])
  const [customNote, setCustomNote] = useState('')

  const numericBudget = Math.max(40, Number(budget) || 150)

  const sampleMatches = menuItems.filter((item) => {
    if (!item.available || item.price > numericBudget) return false
    if (selectedPref === 'Vegetarian') return item.isVeg
    if (selectedPref === 'Under ₹100') return item.price <= 100
    if (selectedPref === 'Quick Prep (<10m)') {
      return parseInt(item.prepTime, 10) <= 10
    }
    return parseInt(item.protein, 10) >= 20
  }).slice(0, 3)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">
              AI Food Assistant
            </h1>
            <Badge tone="orange">Demo UI • Sample Data Only</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Interactive UI preview of meal recommendations. Not connected to a live AI model.
          </p>
        </div>
      </div>

      {/* Explicit Demo Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>
          <strong>Demo UI Notice:</strong> Responses below are generated from static sample menu
          data to preview the FoodSync Assistant experience—no real AI inference is running.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls panel */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
          <div>
            <label
              htmlFor="ai-budget"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Target Budget (INR)
            </label>
            <div className="relative mt-2">
              <IndianRupee className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="ai-budget"
                type="number"
                min={30}
                max={1000}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3 pl-9 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Food Preference
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2">
              {AI_PREFERENCES.map((pref) => {
                const active = selectedPref === pref
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setSelectedPref(pref)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-[#FC8019] bg-[#FFF3E8] text-[#282C3F]'
                        : 'border-[#E9E9EB] bg-white text-[#686B78] hover:border-[#FC8019]/50'
                    }`}
                  >
                    {pref}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Chat-style Preview */}
        <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-2xl border border-[#282C3F]/10 bg-[#1C1F2B] text-white shadow-lg">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019]/20 text-[#FC8019]">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">FoodSync Meal Advisor</p>
                <p className="text-[11px] text-[#93959F]">Demo UI • Static Sample Catalog</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1BA672]/20 px-3 py-1 text-[11px] font-semibold text-[#1BA672]">
              <Sparkles className="h-3 w-3" />
              Preview Mode
            </span>
          </div>

          <div className="flex-1 space-y-5 p-6">
            {/* User sample bubble */}
            <div className="ml-auto max-w-md rounded-2xl rounded-tr-sm bg-[#FC8019] px-4 py-3 text-sm font-medium">
              Show me <strong>{selectedPref}</strong> options under{' '}
              <strong>{formatINR(numericBudget)}</strong>
              {customNote ? ` (${customNote})` : ''}.
            </div>

            {/* Sample response */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Sample Recommendations ({sampleMatches.length} matched)
              </p>

              {sampleMatches.length === 0 ? (
                <p className="text-sm text-slate-300">
                  No sample dishes matched under {formatINR(numericBudget)} for &ldquo;
                  {selectedPref}&rdquo;. Try increasing the budget to ₹150+.
                </p>
              ) : (
                <div className="space-y-3">
                  {sampleMatches.map((meal) => (
                    <div
                      key={meal.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-white">{meal.name}</p>
                        <p className="text-xs text-slate-400">
                          {meal.vendor} • {meal.calories} kcal • {meal.protein} protein •{' '}
                          {meal.prepTime}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <span className="font-display text-sm font-bold text-emerald-400">
                          {formatINR(meal.price)}
                        </span>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => onAddToCart(meal)}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Visual chat input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
            }}
            className="flex items-center gap-2 border-t border-slate-800 bg-slate-900/70 px-4 py-3"
          >
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Add optional note (e.g. nut-free, lunch)..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Update preview prompt"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
