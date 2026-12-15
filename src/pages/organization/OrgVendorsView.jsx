import { useState } from 'react'
import { Search, Check, X, Eye, MapPin, Star } from 'lucide-react'

const STATUS_FILTERS = ['All', 'Approved', 'Pending', 'Rejected']

export function OrgVendorsView({
  mode = 'all',
  vendors,
  locations,
  onApproveVendor,
  onRejectVendor,
  onToggleVendorActive,
  onAssignVendorLocations,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(mode === 'approvals' ? 'Pending' : 'All')
  const [detailVendor, setDetailVendor] = useState(null)

  const isApprovalsMode = mode === 'approvals'

  const filtered = vendors.filter((v) => {
    if (isApprovalsMode && v.approvalStatus !== 'Pending') return false
    const matchesSearch =
      !searchQuery.trim() ||
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      isApprovalsMode || statusFilter === 'All' || v.approvalStatus === statusFilter
    return matchesSearch && matchesStatus
  })

  function toggleLocationForVendor(vendor, locName) {
    const exists = vendor.assignedLocations.includes(locName)
    const next = exists
      ? vendor.assignedLocations.filter((x) => x !== locName)
      : [...vendor.assignedLocations, locName]
    onAssignVendorLocations(vendor.id, next)
    setDetailVendor((prev) => (prev ? { ...prev, assignedLocations: next } : null))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          {isApprovalsMode ? 'Vendor Approvals' : 'Vendor Management'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {isApprovalsMode
            ? 'Review pending culinary partner applications and approve or reject onboarding.'
            : 'Manage registered vendors, branch assignments, approvals, and active status.'}
        </p>
      </div>

      {/* Search & Filter bar */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vendor or cuisine..."
            className="w-full rounded-xl border border-slate-200 py-2 pr-3 pl-10 text-xs focus:border-emerald-600 focus:outline-none"
          />
        </div>

        {!isApprovalsMode && (
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#FC8019] text-white'
                    : 'bg-[#F8F8F8] text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-slate-900">
            {isApprovalsMode ? 'No pending vendor applications' : 'No matching vendors found'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {isApprovalsMode
              ? 'All vendor applications have been reviewed.'
              : 'Try clearing your search or status filter.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((vendor) => (
            <article
              key={vendor.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      {vendor.name}
                    </h2>
                    <p className="text-xs text-slate-500">{vendor.cuisine}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      vendor.approvalStatus === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : vendor.approvalStatus === 'Pending'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {vendor.approvalStatus}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {vendor.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {vendor.assignedLocations.length} branch(es)
                  </span>
                  <span>{vendor.onTimeRate}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setDetailVendor(vendor)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-300 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details &amp; Branches
                </button>

                <div className="flex items-center gap-2">
                  {vendor.approvalStatus === 'Pending' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onRejectVendor(vendor.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => onApproveVendor(vendor.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FC8019] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#E56E0C] cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Approve
                      </button>
                    </>
                  ) : (
                    vendor.approvalStatus === 'Approved' && (
                      <button
                        type="button"
                        onClick={() => onToggleVendorActive(vendor.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                          vendor.active
                            ? 'border border-rose-200 text-rose-600 hover:bg-rose-50'
                            : 'bg-emerald-700 text-white hover:bg-emerald-800'
                        }`}
                      >
                        {vendor.active ? 'Deactivate' : 'Activate'}
                      </button>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Vendor Details & Location Assignment Modal */}
      {detailVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            onClick={() => setDetailVendor(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {detailVendor.name}
                </h2>
                <p className="text-xs text-slate-500">{detailVendor.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailVendor(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2">
                Assign to Organization Locations
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {locations.map((loc) => (
                  <label
                    key={loc.id}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={detailVendor.assignedLocations.includes(loc.name)}
                      onChange={() => toggleLocationForVendor(detailVendor, loc.name)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-700"
                    />
                    {loc.name}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
