import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Search,
  MapPin,
  Sparkles,
  Clock,
  CheckCircle2,
  TrendingDown,
} from 'lucide-react'
import { Button } from '../common/Button'
import { Badge } from '../common/Badge'

const TRUST_SECTORS = ['Education', 'Healthcare', 'Corporate', 'Retail', 'Industrial']

export function HeroSection() {
  const [heroQuery, setHeroQuery] = useState('')
  const navigate = useNavigate()

  function handleHeroSearch(e) {
    e.preventDefault()
    const target = heroQuery.trim()
      ? `/dashboard/explore?q=${encodeURIComponent(heroQuery.trim())}`
      : '/dashboard/explore'
    navigate(target)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF3E8]/75 via-white to-white pt-10 pb-20 sm:pt-14 lg:pt-16 lg:pb-24">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#FC8019]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy & Swiggy-inspired prominent search */}
          <div className="lg:col-span-6">
            <Badge tone="orange" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Fresh Food Commerce &amp; Multi-Sector Intelligence
            </Badge>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#282C3F] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Order fresh meals,{' '}
              <span className="text-[#FC8019]">synced for every workplace</span> &amp; campus.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#686B78] sm:text-lg">
              Discover chef-crafted bowls, salads, and hot meals with real-time kitchen availability,
              group lunch planning, and predictive zero-waste demand intelligence.
            </p>

            {/* Prominent Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-7 flex flex-col gap-2.5 rounded-2xl border border-[#E9E9EB] bg-white p-2 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2 border-b border-[#E9E9EB] px-3 py-2 sm:border-b-0 sm:border-r sm:py-0">
                <MapPin className="h-4 w-4 shrink-0 text-[#FC8019]" />
                <span className="text-xs font-bold text-[#282C3F] whitespace-nowrap">
                  Coimbatore, Tamil Nadu
                </span>
              </div>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#686B78]" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search for Idli, Masala Dosa, Biryani, or kitchens..."
                  className="w-full bg-transparent py-2 pr-3 pl-9 text-sm text-[#282C3F] placeholder:text-[#93959F] focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" size="md" className="shrink-0">
                Find Food
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="amber" size="md" to="/register">
                Create Free Account
              </Button>
              <Button variant="secondary" size="md" href="#discovery">
                Explore Popular Dishes
              </Button>
            </div>

            <div className="mt-9 border-t border-[#E9E9EB] pt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#686B78]">
                Trusted across five mission-critical sectors
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {TRUST_SECTORS.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#282C3F]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#1BA672]" />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right visual showcase */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white p-2.5 shadow-xl shadow-slate-900/10">
              <img
                src="/images/hero-meals.jpg"
                alt="Curated healthy meal bowls prepared for multi-sector dining"
                className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px] lg:h-[460px]"
              />

              <div className="animate-float-slow absolute top-6 left-6 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#686B78]">
                      Avg. Prep Time
                    </p>
                    <p className="font-display text-lg font-extrabold text-[#282C3F]">10–15 min</p>
                  </div>
                </div>
              </div>

              <div className="absolute right-6 bottom-6 left-6 sm:left-auto sm:w-72 rounded-2xl bg-[#282C3F]/95 p-4 text-white shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FC8019]">
                    <TrendingDown className="h-4 w-4" />
                    Zero-Waste Kitchens
                  </span>
                  <span className="rounded-full bg-[#1BA672]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#1BA672]">
                    -31% Waste
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold">
                  Real-Time Menu &amp; Group Drops
                </p>
                <p className="mt-0.5 text-xs text-[#D4D5D9]">
                  Allergen-screened meals delivered on schedule
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
