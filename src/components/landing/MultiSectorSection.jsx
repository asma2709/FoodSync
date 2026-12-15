import { useState } from 'react'
import {
  GraduationCap,
  HeartPulse,
  Building2,
  ShoppingBag,
  Factory,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import { SECTORS } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Button } from '../common/Button'

const SECTOR_ICONS = {
  education: GraduationCap,
  healthcare: HeartPulse,
  corporate: Building2,
  retail: ShoppingBag,
  industrial: Factory,
}

export function MultiSectorSection() {
  const [activeId, setActiveId] = useState(SECTORS[0].id)
  const current = SECTORS.find((s) => s.id === activeId) || SECTORS[0]
  const ActiveIcon = SECTOR_ICONS[current.id] || Building2

  return (
    <section id="sectors" className="bg-white py-20 sm:py-24 border-b border-[#E9E9EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Multi-Sector Architecture"
          title="One food-commerce core, purpose-built for five industries"
          description="FoodSync adapts its compliance rules, portion sizing, and forecasting signals to the exact realities of your environment."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {SECTORS.map((sector) => {
            const Icon = SECTOR_ICONS[sector.id]
            const isActive = sector.id === current.id
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FC8019] text-white shadow-md shadow-orange-500/20'
                    : 'border border-[#E9E9EB] bg-[#F8F8F8] text-[#282C3F] hover:border-[#FC8019]/50 hover:bg-[#FFF3E8]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {sector.name}
              </button>
            )
          })}
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E9E9EB] bg-gradient-to-br from-[#FFF3E8]/55 via-white to-[#F8F8F8] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FC8019] text-white shadow-sm">
                <ActiveIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#282C3F] sm:text-3xl">
                {current.name}: {current.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#686B78]">
                {current.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-sm font-semibold text-[#282C3F]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1BA672]" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button variant="primary" size="md" to="/register">
                  Launch {current.name} Workspace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {current.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#E9E9EB] bg-white p-6 shadow-xs"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#686B78]">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-4xl font-extrabold text-[#FC8019]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
