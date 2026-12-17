import { useState } from 'react'
import { BarChart3, TrendingUp, Clock, Info } from 'lucide-react'
import {
  REVENUE_SERIES_DAILY,
  REVENUE_SERIES_WEEKLY,
  PEAK_HOURS,
} from '../../data/vendorDashboardData'
import { formatINR } from '../../utils/currency'

export function VendorAnalyticsView({ menuItems }) {
  const [timeframe, setTimeframe] = useState('weekly')
  const series = timeframe === 'weekly' ? REVENUE_SERIES_WEEKLY : REVENUE_SERIES_DAILY
  const maxRevenue = Math.max(...series.map((d) => d.revenue))
  const totalPeriodRevenue = series.reduce((sum, d) => sum + d.revenue, 0)
  const totalPeriodOrders = series.reduce((sum, d) => sum + d.orders, 0)

  const popularDishes = [...menuItems].sort((a, b) => b.ordersToday - a.ordersToday)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Sales Analytics</h1>
          <p className="mt-1 text-sm text-slate-600">
            Sample daily &amp; weekly revenue curves, order trends, and popular items.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {['daily', 'weekly'].map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold capitalize transition-colors cursor-pointer ${
                timeframe === tf
                  ? 'bg-[#FC8019] text-white'
                  : 'text-[#686B78] hover:text-[#282C3F]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900">
        <Info className="h-4 w-4 shrink-0 text-emerald-700" />
        <span>Illustrative sample analytics data for UI preview—not connected to live POS sales.</span>
      </div>

      {/* Revenue Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-5 w-5 text-emerald-700" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {timeframe === 'weekly' ? 'Weekly' : 'Daily'} Revenue &amp; Order Trends
              </h2>
              <p className="text-xs text-slate-500">
                Total: {formatINR(totalPeriodRevenue)} across {totalPeriodOrders} sample orders
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <TrendingUp className="h-3.5 w-3.5" />
            Steady Upward Trend
          </span>
        </div>

        <div className="mt-6 grid grid-cols-7 items-end gap-3 h-56">
          {series.map((point) => {
            const pct = Math.round((point.revenue / maxRevenue) * 100)
            return (
              <div key={point.label} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-[11px] font-semibold text-slate-500">{formatINR(point.revenue)}</span>
                <div className="flex w-full items-end justify-center h-40">
                  <div
                    className="w-7 sm:w-11 rounded-t-xl bg-gradient-to-t from-[#E56E0C] to-[#FC8019] transition-all duration-300"
                    style={{ height: `${pct}%` }}
                    title={`${point.label}: ${formatINR(point.revenue)} (${point.orders} orders)`}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-700">{point.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Popular Food Items + Peak Ordering Periods */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Popular Food Items
          </h2>
          <div className="space-y-3">
            {popularDishes.map((dish, index) => (
              <div
                key={dish.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 font-display text-xs font-bold text-emerald-800">
                    #{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{dish.name}</p>
                    <p className="text-xs text-slate-500">{dish.category}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-slate-900">{dish.ordersToday} orders</p>
                  <p className="text-xs text-emerald-700">
                    {formatINR(dish.ordersToday * dish.price)} est.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-emerald-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Peak Ordering Periods
            </h2>
          </div>
          <div className="space-y-3.5">
            {PEAK_HOURS.map((slot) => (
              <div key={slot.window} className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{slot.window}</span>
                  <span className="text-emerald-700">{slot.share}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{slot.volume}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
