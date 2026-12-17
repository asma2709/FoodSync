import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { LOW_STOCK_ALERTS } from '../../data/vendorDashboardData'
import { formatINR } from '../../utils/currency'

export function VendorInventoryView({ menuItems, onToggleAvailability }) {
  const availableItems = menuItems.filter((i) => i.available)
  const unavailableItems = menuItems.filter((i) => !i.available)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Inventory &amp; Availability
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Toggle dish availability in real time and review sample ingredient stock alerts.
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Available Dishes
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold text-emerald-700">
            {availableItems.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Unavailable / Paused
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold text-rose-600">
            {unavailableItems.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Low-Stock Sample Alerts
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold text-amber-600">
            {LOW_STOCK_ALERTS.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Availability Table */}
        <section className="xl:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Menu Availability Controls
          </h2>

          <div className="divide-y divide-slate-100">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.available ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.category} • {formatINR(item.price)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleAvailability(item.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    item.available
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.available ? 'In Stock (Pause)' : 'Paused (Enable)'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Low-stock sample alerts */}
        <section className="xl:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Low-Stock Sample Alerts
            </h2>
          </div>

          <div className="space-y-3">
            {LOW_STOCK_ALERTS.map((alert) => (
              <div
                key={alert.id}
                className={`rounded-xl border p-4 ${
                  alert.severity === 'high'
                    ? 'border-rose-200 bg-rose-50/60'
                    : 'border-amber-200 bg-amber-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">{alert.ingredient}</p>
                  <span className="text-xs font-bold text-amber-800">{alert.remaining}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{alert.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
