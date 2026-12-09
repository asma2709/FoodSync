import { useState } from 'react'
import { BarChart3, Clock, Info, Star } from 'lucide-react'
import {
  ORG_ORDER_TRENDS_DAILY,
  ORG_ORDER_TRENDS_WEEKLY,
  ORG_POPULAR_ITEMS,
} from '../../data/orgDashboardData'
import { PEAK_HOURS } from '../../data/vendorDashboardData'

export function OrgReportsView({ locations, vendors }) {
  const [timeframe, setTimeframe] = useState('weekly')
  const series = timeframe === 'weekly' ? ORG_ORDER_TRENDS_WEEKLY : ORG_ORDER_TRENDS_DAILY
  const maxOrders = Math.max(...series.map((d) => d.orders))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Reports &amp; Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sample branch statistics, vendor performance, and ordering trends.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {['daily', 'weekly'].map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                timeframe === tf ? 'bg-emerald-700 text-white' : 'text-slate-600'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900">
        <Info className="h-4 w-4 shrink-0 text-emerald-700" />
        <span>Sample analytics preview—no live backend telemetry is connected.</span>
      </div>

      {/* Order Trends Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <BarChart3 className="h-5 w-5 text-emerald-700" />
          <h2 className="font-display text-lg font-bold text-slate-900">
            {timeframe === 'weekly' ? 'Weekly' : 'Daily'} Organization Order Trends
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-7 items-end gap-3 h-52">
          {series.map((pt) => {
            const pct = Math.round((pt.orders / maxOrders) * 100)
            return (
              <div key={pt.label} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-[11px] font-semibold text-slate-500">{pt.orders}</span>
                <div className="flex w-full items-end justify-center h-36">
                  <div
                    className="w-7 sm:w-11 rounded-t-xl bg-gradient-to-t from-emerald-700 to-emerald-400"
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-700">{pt.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Location Stats + Peak Hours */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Location-Wise Order Statistics
          </h2>
          <div className="space-y-3">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{loc.name}</p>
                  <p className="text-slate-500">{loc.membersCount} registered members</p>
                </div>
                <span className="font-display text-sm font-extrabold text-emerald-700">
                  {loc.dailyOrders} / day
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-emerald-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">Peak Ordering Hours</h2>
          </div>
          <div className="space-y-3">
            {PEAK_HOURS.map((slot) => (
              <div key={slot.window} className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{slot.window}</span>
                  <span className="text-emerald-700">{slot.share}</span>
                </div>
                <p className="mt-1 text-slate-500">{slot.volume}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Popular Food Items + Vendor Performance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Popular Food Items
          </h2>
          <div className="space-y-3">
            {ORG_POPULAR_ITEMS.map((item, i) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    #{i + 1} {item.name}
                  </p>
                  <p className="text-slate-500">{item.vendor}</p>
                </div>
                <span className="font-bold text-emerald-700">{item.orders} orders</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Vendor Performance
          </h2>
          <div className="space-y-3">
            {vendors
              .filter((v) => v.approvalStatus === 'Approved')
              .map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{v.name}</p>
                    <p className="text-slate-500">On-time: {v.onTimeRate}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {v.rating}
                  </span>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  )
}
