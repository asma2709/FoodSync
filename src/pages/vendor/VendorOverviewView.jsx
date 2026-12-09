import { Link } from 'react-router-dom'
import {
  DollarSign,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Star,
  TrendingUp,
  ArrowRight,
} from 'lucide-react'
import { StatCard } from '../../components/vendor/StatCard'
import { REVENUE_SERIES_WEEKLY, PEAK_HOURS } from '../../data/vendorDashboardData'

export function VendorOverviewView({ orders, menuItems }) {
  const pendingCount = orders.filter((o) =>
    ['Pending', 'Accepted', 'Preparing', 'Ready'].includes(o.status)
  ).length
  const completedCount = orders.filter((o) => o.status === 'Completed').length
  const totalRevenue = orders
    .filter((o) => o.status !== 'Rejected')
    .reduce((sum, o) => sum + o.total, 0)

  const maxRev = Math.max(...REVENUE_SERIES_WEEKLY.map((d) => d.revenue))
  const bestSellers = [...menuItems].sort((a, b) => b.ordersToday - a.ordersToday).slice(0, 4)

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Vendor Overview</h1>
          <p className="mt-1 text-sm text-slate-600">
            Sample kitchen performance, active orders, and daily demand insights.
          </p>
        </div>
        <Link
          to="/vendor/dashboard/orders"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
        >
          Manage Active Orders
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 5 Stat Cards (computed from shared frontend orders) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Order Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          subtitle="From shared frontend orders"
          icon={DollarSign}
          tone="emerald"
        />
        <StatCard
          title="Total Orders"
          value={orders.length}
          subtitle="Across all statuses"
          icon={ShoppingBag}
          tone="teal"
        />
        <StatCard
          title="Pending / Active"
          value={pendingCount}
          subtitle="Needs kitchen action"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          title="Completed Orders"
          value={completedCount}
          subtitle="Fulfilled orders"
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          title="Avg. Rating"
          value="4.9"
          subtitle="Sample rating preview"
          icon={Star}
          tone="amber"
        />
      </div>

      {/* Revenue Overview Chart + Peak Ordering Hours */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="xl:col-span-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Revenue Overview (Sample Weekly)
              </h2>
              <p className="text-xs text-slate-500">Illustrative 7-day kitchen gross revenue</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <TrendingUp className="h-3.5 w-3.5" />
              +14.2% vs last week
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-3 h-52">
            {REVENUE_SERIES_WEEKLY.map((day) => {
              const heightPct = Math.round((day.revenue / maxRev) * 100)
              return (
                <div key={day.label} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    ${day.revenue}
                  </span>
                  <div className="flex w-full items-end justify-center h-36">
                    <div
                      className="w-7 sm:w-10 rounded-t-xl bg-gradient-to-t from-emerald-700 to-emerald-500 transition-all duration-300 hover:from-emerald-800 hover:to-emerald-600"
                      style={{ height: `${heightPct}%` }}
                      title={`${day.label}: $${day.revenue} (${day.orders} orders)`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">{day.label}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section className="xl:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">Peak Ordering Hours</h2>
          <p className="mt-0.5 text-xs text-slate-500">Sample daily order concentration</p>

          <div className="mt-5 space-y-4">
            {PEAK_HOURS.map((slot) => (
              <div key={slot.window} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{slot.window}</span>
                  <span className="text-emerald-700">{slot.share}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{slot.volume}</p>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: slot.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Orders + Best-Selling Food Items */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="xl:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Recent Orders</h2>
            <Link
              to="/vendor/dashboard/orders"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {orders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-bold text-emerald-700">
                      {order.id}
                    </span>
                    <span className="text-xs text-slate-400">• {order.timeLabel}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.customerName} ({order.location})
                  </p>
                  <p className="text-xs text-slate-500">
                    {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {order.status}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-900">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Best-Selling Items</h2>
            <Link
              to="/vendor/dashboard/menu"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Manage menu
            </Link>
          </div>

          <div className="space-y-3">
            {bestSellers.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-100 p-2.5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-meals.jpg'
                  }}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900">{item.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {item.ordersToday} orders today • ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
