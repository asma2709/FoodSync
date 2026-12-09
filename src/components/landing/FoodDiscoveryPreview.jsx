import { useState } from 'react'
import { Clock, Flame, Star, ShieldAlert, Sparkles } from 'lucide-react'
import { DISCOVERY_MEALS } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Badge } from '../common/Badge'

const FILTER_TABS = ['All', 'Corporate', 'Education', 'Healthcare']

export function FoodDiscoveryPreview() {
  const [activeSector, setActiveSector] = useState('All')

  const filteredMeals =
    activeSector === 'All'
      ? DISCOVERY_MEALS
      : DISCOVERY_MEALS.filter((meal) => meal.sector === activeSector)

  return (
    <section id="discovery" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Food Discovery Preview"
          title="Curated menus tailored to every dietary rule & sector"
          description="Browse sample meals enriched with macro profiles, allergen tags, prep windows, and real-time demand signals."
        />

        {/* Sector filter bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeSector === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSector(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300 hover:text-emerald-800'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Sample meal cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredMeals.map((meal) => (
            <article
              key={meal.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-200"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={meal.image}
                  alt={meal.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-meals.jpg'
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <Badge tone="dark" className="bg-slate-950/80 backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    {meal.demandBadge}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-xs">
                  {meal.price}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs font-medium text-emerald-700">
                  <span>{meal.sector}</span>
                  <span className="inline-flex items-center gap-1 text-slate-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {meal.rating}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 leading-snug">
                  {meal.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{meal.vendor}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {meal.dietary.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-amber-500" />
                    <span>{meal.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-800">{meal.protein}</span>
                    <span>protein</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{meal.prepTime}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-500">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">Allergens: {meal.allergens.join(', ')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
