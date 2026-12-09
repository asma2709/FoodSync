import { ArrowRight, Sparkles, TrendingDown, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { Button } from '../common/Button'
import { Badge } from '../common/Badge'

const TRUST_SECTORS = ['Education', 'Healthcare', 'Corporate', 'Retail', 'Industrial']

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-[#FAFAF9] to-[#FAFAF9] pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
      {/* Subtle decorative radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-emerald-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-32 -left-24 h-[340px] w-[340px] rounded-full bg-amber-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <Badge tone="emerald" className="mb-5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              AI-Powered Multi-Sector Food Intelligence
            </Badge>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Smarter food discovery,{' '}
              <span className="bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                zero-waste operations
              </span>{' '}
              at every scale.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              FoodSync unifies personalized meal discovery, AI dietary guidance, group planning, and
              predictive vendor demand intelligence across campuses, hospitals, workplaces, retail,
              and industrial sites.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" to="/request-demo">
                Request Sector Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" href="#discovery">
                Explore UI Preview
              </Button>
            </div>

            <div className="mt-10 border-t border-slate-200/80 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Built for five mission-critical sectors
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {TRUST_SECTORS.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right visual showcase */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-xl shadow-slate-900/5">
              <img
                src="/images/hero-meals.jpg"
                alt="Curated healthy meal bowls prepared for multi-sector dining"
                className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px] lg:h-[460px]"
              />

              {/* Top floating telemetry badge */}
              <div className="animate-float-slow absolute top-6 left-6 rounded-2xl border border-white/70 bg-white/92 px-4 py-3 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <TrendingDown className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Prep Waste Reduced
                    </p>
                    <p className="font-display text-lg font-extrabold text-slate-900">-31.4%</p>
                  </div>
                </div>
              </div>

              {/* Bottom floating compliance & forecast card */}
              <div className="absolute right-6 bottom-6 left-6 sm:left-auto sm:w-72 rounded-2xl border border-white/70 bg-slate-950/90 p-4 text-white shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    Sample Forecast Preview
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    96.4% Fit
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold">
                  Thursday Lunch Wave • 590 Portions
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Allergen-screened across 3 culinary vendors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
