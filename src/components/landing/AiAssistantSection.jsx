import { useState } from 'react'
import { Bot, CheckCircle2, Sparkles, SlidersHorizontal } from 'lucide-react'
import { AI_PREVIEW_SCENARIOS } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Badge } from '../common/Badge'

export function AiAssistantSection() {
  const [selectedId, setSelectedId] = useState(AI_PREVIEW_SCENARIOS[0].id)
  const activeScenario =
    AI_PREVIEW_SCENARIOS.find((s) => s.id === selectedId) || AI_PREVIEW_SCENARIOS[0]

  return (
    <section id="ai-assistant" className="bg-white py-20 sm:py-24 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left description & preset scenario selector */}
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="AI Food Assistant"
              title="Instant nutrition, allergen, and budget intelligence"
              description="Select a sample operational prompt below to preview how FoodSync’s AI Assistant helps dietitians, campus planners, and shift managers make faster menu decisions."
            />

            <div className="mt-8 space-y-3">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Sample UI Preview Scenarios
              </p>
              {AI_PREVIEW_SCENARIOS.map((scenario) => {
                const active = scenario.id === activeScenario.id
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => setSelectedId(scenario.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {scenario.label}
                      </span>
                      <Badge tone={active ? 'emerald' : 'slate'}>{scenario.sector}</Badge>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{scenario.prompt}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right AI Assistant UI Preview card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-2xl shadow-slate-900/10">
              {/* Mock window header */}
              <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Bot className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">FoodSync Copilot</p>
                    <p className="text-xs text-slate-400">Static UI Preview • Sample Data</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeScenario.confidence}
                </span>
              </div>

              {/* Conversation preview */}
              <div className="space-y-6 p-6 sm:p-8">
                {/* User prompt bubble */}
                <div className="ml-auto max-w-lg rounded-2xl rounded-tr-sm bg-emerald-700 px-4 py-3 text-sm leading-relaxed text-white">
                  {activeScenario.prompt}
                </div>

                {/* Assistant structured response */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <h3 className="font-display text-sm font-bold text-white">
                      {activeScenario.responseTitle}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeScenario.summary}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {activeScenario.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col justify-between gap-1 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 sm:flex-row sm:items-center"
                      >
                        <span className="text-sm font-medium text-white">{item.label}</span>
                        <span className="text-xs font-medium text-emerald-400">{item.meta}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
