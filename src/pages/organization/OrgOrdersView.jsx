import { useState } from 'react'
import { formatINR } from '../../utils/currency'

export function OrgOrdersView({ orders, locations, vendors }) {
  const [locationFilter, setLocationFilter] = useState('All')
  const [vendorFilter, setVendorFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = orders.filter((o) => {
    const matchLoc = locationFilter === 'All' || o.location === locationFilter
    const matchVendor = vendorFilter === 'All' || o.vendor === vendorFilter
    const matchStatus = statusFilter === 'All' || o.status === statusFilter
    return matchLoc && matchVendor && matchStatus
  })

  const totalAmount = filtered.reduce((sum, o) => sum + o.total, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Orders Overview</h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor order volume across all organization branches and vendors.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900">
          Filtered Total: {formatINR(totalAmount)} ({filtered.length} orders)
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-600 focus:outline-none"
        >
          <option value="All">All Locations</option>
          {locations.map((l) => (
            <option key={l.id} value={l.name}>
              {l.name}
            </option>
          ))}
        </select>

        <select
          value={vendorFilter}
          onChange={(e) => setVendorFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-600 focus:outline-none"
        >
          <option value="All">All Vendors</option>
          {vendors.map((v) => (
            <option key={v.id} value={v.name}>
              {v.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-600 focus:outline-none"
        >
          {['All', 'Pending', 'Accepted', 'Preparing', 'Ready', 'Completed', 'Rejected'].map((st) => (
            <option key={st} value={st}>
              Status: {st}
            </option>
          ))}
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5 font-semibold">Order ID</th>
                <th className="py-3.5 px-4 font-semibold">Location</th>
                <th className="py-3.5 px-4 font-semibold">Vendor</th>
                <th className="py-3.5 px-4 font-semibold">Items &amp; Member</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-5 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No orders match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-bold text-emerald-700">
                      {o.id}
                      <span className="block text-[10px] font-normal text-slate-400">
                        {o.timeLabel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{o.location}</td>
                    <td className="py-3.5 px-4 text-slate-700">{o.vendor}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">
                        {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                      </p>
                      <p className="text-slate-500">{o.customerName}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-display text-sm font-extrabold text-slate-900">
                      {formatINR(o.total)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
