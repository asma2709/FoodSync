import { ArrowRight } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Button } from '../common/Button'

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="From onboarding to zero-waste dining in four steps"
          description="Designed for fast deployment across single-site cafeterias or nationwide multi-sector networks."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 font-display text-sm font-extrabold text-emerald-700 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                {item.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
            Ready to bring intelligent food operations to your organization?
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-emerald-100">
            Start with a guided sector walkthrough and see how FoodSync connects discovery,
            planning, and demand prediction.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button variant="amber" size="lg" to="/request-demo">
              Request Sector Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              to="/login"
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/40"
            >
              Sign In to Portal
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
