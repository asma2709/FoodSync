import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { VENDOR_FORECAST_DATA } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Badge } from '../common/Badge'

export function VendorIntelligenceSection() {
  const { vendorName, accuracy, wasteSaved, weeklySeries, alerts } = VENDOR_FORECAST_DATA
  const maxVal = Math.max(...weeklySeries.map((d) => Math.max(d.predicted, d.baseline)))

  return (
    <section
      id="vendor-intelligence"
      className="bg-slate-950 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <Badge tone="emerald" className="mb-4 border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
              <BarChart3 className="h-3.5 w-3.5" />
              Vendor Intelligence &amp; Demand AI
            </Badge>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-[1.15]">
              Know tomorrow’s prep volume before the kitchen opens.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              FoodSync translates calendar events, hybrid attendance, weather, and historical
              velocity into clear daily prep curves—empowering culinary partners to cut overproduction
              and protect margins.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xs font-medium text-slate-400">Forecast Accuracy</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-emerald-400">
                  {accuracy}
                </p>
                <p className="mt-1 text-xs text-slate-400">7-day rolling window</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xs font-medium text-slate-400">Overprep Reduced</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-amber-400">
                  -{wasteSaved}
                </p>
                <p className="mt-1 text-xs text-slate-400">Avg. partner kitchen</p>
              </div>
            </div>
          </div>

          {/* Right demand forecast preview card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Sample Demand Forecast
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                    {vendorName}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    AI Predicted
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    Static Baseline
                  </span>
                </div>
              </div>

              {/* Clean CSS Bar Chart */}
              <div className="mt-7 grid grid-cols-7 items-end gap-3 h-48">
                {weeklySeries.map((day) => {
                  const predHeight = Math.round((day.predicted / maxVal) * 100)
                  const baseHeight = Math.round((day.baseline / maxVal) * 100)
                  return (
                    <div key={day.day} className="flex h-full flex-col items-center justify-end gap-2">
                      <div className="flex w-full items-end justify-center gap-1.5 h-36">
                        <div
                          className="w-2.5 sm:w-3.5 rounded-t-md bg-slate-700 transition-all duration-300"
                          style={{ height: `${baseHeight}%` }}
                          title={`Baseline: ${day.baseline} portions`}
                        />
                        <div
                          className="w-2.5 sm:w-3.5 rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-300"
                          style={{ height: `${predHeight}%` }}
                          title={`Predicted: ${day.predicted} portions`}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-400">{day.day}</span>
                    </div>
                  )
                })}
              </div>

              {/* Actionable prep alerts */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.title}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center gap-2">
                      {alert.tone === 'amber' ? (
                        <TrendingUp className="h-4 w-4 text-amber-400 shrink-0" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      )}
                      <p className="text-xs font-bold text-white">{alert.title}</p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{alert.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
                <AlertTriangle className="h-3.5 w-3.5 text-slate-500" />
                <span>UI preview using illustrative weekly portion data.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
