import { Link } from 'react-router-dom'
import {
  MapPin,
  Store,
  Users,
  ShoppingBag,
  Utensils,
  Activity,
  Star,
  ArrowRight,
} from 'lucide-react'
import { StatCard } from '../../components/vendor/StatCard'
import { ORG_RECENT_ACTIVITY } from '../../data/orgDashboardData'

export function OrgOverviewView({ locations, vendors, members, services, orders }) {
  const activeServices = services.filter((s) => s.active).length
  const totalTodayOrders = orders.length
  const approvedVendors = vendors.filter((v) => v.approvalStatus === 'Approved')

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Organization Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Enterprise dining operations, branch performance, and vendor governance.
          </p>
        </div>

        <Link
          to="/organization/dashboard/approvals"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
        >
          Review Vendor Approvals
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Total Locations"
          value={locations.length}
          subtitle={`${locations.filter((l) => l.active).length} active branches`}
          icon={MapPin}
          tone="emerald"
        />
        <StatCard
          title="Registered Vendors"
          value={vendors.length}
          subtitle={`${approvedVendors.length} approved partners`}
          icon={Store}
          tone="teal"
        />
        <StatCard
          title="Total Members"
          value={members.length}
          subtitle="Registered directory members"
          icon={Users}
          tone="emerald"
        />
        <StatCard
          title="Platform Orders"
          value={totalTodayOrders}
          subtitle="Live shared frontend orders"
          icon={ShoppingBag}
          tone="amber"
        />
        <StatCard
          title="Food Service Activity"
          value={`${activeServices}/${services.length}`}
          subtitle="Active meal programs"
          icon={Utensils}
          tone="slate"
        />
      </div>

      {/* Location-wise Statistics + Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="xl:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Location-Wise Statistics
            </h2>
            <Link
              to="/organization/dashboard/locations"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Manage branches
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-slate-900">{loc.name}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        loc.active
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {loc.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {loc.assignedVendors.length} assigned vendors • {loc.membersCount} members
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-display text-base font-extrabold text-emerald-700">
                    {loc.dailyOrders} orders/day
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-emerald-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">Recent Activity</h2>
          </div>

          <div className="space-y-3.5">
            {ORG_RECENT_ACTIVITY.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-900">{item.title}</p>
                  <span className="text-[11px] text-slate-400">{item.time}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Vendor Performance Overview */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Vendor Performance Overview
          </h2>
          <Link
            to="/organization/dashboard/vendors"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            All vendors
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                <th className="py-3 pr-4 font-semibold">Vendor</th>
                <th className="py-3 px-4 font-semibold">Cuisine</th>
                <th className="py-3 px-4 font-semibold">Weekly Orders</th>
                <th className="py-3 px-4 font-semibold">On-Time Rate</th>
                <th className="py-3 pl-4 font-semibold text-right">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {approvedVendors.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold text-slate-900">{v.name}</td>
                  <td className="py-3.5 px-4 text-slate-600">{v.cuisine}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{v.ordersThisWeek}</td>
                  <td className="py-3.5 px-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                      {v.onTimeRate}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right font-semibold text-slate-800">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {v.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
