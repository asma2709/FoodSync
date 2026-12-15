import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Flame, Star, ShieldAlert, ArrowRight } from 'lucide-react'
import { DISCOVERY_MEALS } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'

const FILTER_TABS = ['All', 'Corporate', 'Education', 'Healthcare']

export function FoodDiscoveryPreview() {
  const [activeSector, setActiveSector] = useState('All')

  const filteredMeals =
    activeSector === 'All'
      ? DISCOVERY_MEALS
      : DISCOVERY_MEALS.filter((meal) => meal.sector === activeSector)

  return (
    <section id="discovery" className="bg-[#F8F8F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Popular & Trending Dishes"
          title="Curated menus tailored to every taste & dietary goal"
          description="Explore freshly prepared bowls and hot meals with transparent nutrition, prep times, and allergen tags."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeSector === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSector(tab)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FC8019] text-white shadow-sm'
                    : 'bg-white text-[#282C3F] border border-[#E9E9EB] hover:border-[#FC8019]/50 hover:text-[#FC8019]'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredMeals.map((meal) => (
            <article
              key={meal.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-56 overflow-hidden bg-[#F8F8F8]">
                <img
                  src={meal.image}
                  alt={meal.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-meals.jpg'
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />
                <div className="absolute top-3 left-3 rounded-lg bg-[#FC8019] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
                  {meal.demandBadge}
                </div>
                <div className="absolute bottom-3 left-3 font-display text-lg font-extrabold text-white">
                  {meal.price}
                </div>
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#1BA672] px-2 py-0.5 text-xs font-bold text-white">
                  <Star className="h-3 w-3 fill-white text-white" />
                  {meal.rating}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold text-[#FC8019]">{meal.sector}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#282C3F] leading-snug">
                  {meal.name}
                </h3>
                <p className="mt-1 text-xs text-[#686B78]">{meal.vendor}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {meal.dietary.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#FFF3E8] px-2.5 py-1 text-xs font-semibold text-[#E56E0C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#E9E9EB] pt-4 text-xs text-[#686B78]">
                  <div className="flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-[#FC8019]" />
                    <span>{meal.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#282C3F]">{meal.protein}</span>
                    <span>protein</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{meal.prepTime}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#F8F8F8] px-3 py-2 text-[11px] text-[#686B78]">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Allergens: {meal.allergens.join(', ')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-[#282C3F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1F2B]"
          >
            Browse Full Live Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
