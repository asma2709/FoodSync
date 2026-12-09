import { useState } from 'react'
import { MapPin, Plus, Pencil, Trash2, X, Store } from 'lucide-react'
import { Button } from '../../components/common/Button'

export function OrgLocationsView({
  locations,
  vendors,
  onAddLocation,
  onUpdateLocation,
  onDeleteLocation,
  onToggleLocationStatus,
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    address: '',
    assignedVendors: [],
    active: true,
  })
  const [error, setError] = useState('')

  const vendorNames = vendors.map((v) => v.name)

  function openAdd() {
    setEditingId(null)
    setForm({ name: '', address: '', assignedVendors: [], active: true })
    setError('')
    setModalOpen(true)
  }

  function openEdit(loc) {
    setEditingId(loc.id)
    setForm({
      name: loc.name,
      address: loc.address,
      assignedVendors: loc.assignedVendors,
      active: loc.active,
    })
    setError('')
    setModalOpen(true)
  }

  function toggleVendorInForm(vName) {
    setForm((prev) => ({
      ...prev,
      assignedVendors: prev.assignedVendors.includes(vName)
        ? prev.assignedVendors.filter((x) => x !== vName)
        : [...prev.assignedVendors, vName],
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.address.trim()) {
      setError('Location name and address are required.')
      return
    }
    const payload = {
      name: form.name.trim(),
      address: form.address.trim(),
      assignedVendors: form.assignedVendors,
      active: form.active,
    }
    if (editingId) {
      onUpdateLocation(editingId, payload)
    } else {
      onAddLocation(payload)
    }
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Locations &amp; Branches
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage physical campuses, wings, or sites and assign culinary vendors.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add Location
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {locations.map((loc) => (
          <article
            key={loc.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-emerald-200"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">{loc.name}</h2>
                    <p className="text-xs text-slate-500">{loc.address}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleLocationStatus(loc.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                    loc.active
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {loc.active ? 'Active' : 'Inactive'}
                </button>
              </div>

              <div className="mt-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <Store className="h-3.5 w-3.5" />
                  Assigned Vendors ({loc.assignedVendors.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {loc.assignedVendors.length === 0 ? (
                    <span className="text-xs text-slate-400">No vendors assigned yet</span>
                  ) : (
                    loc.assignedVendors.map((v) => (
                      <span
                        key={v}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => openEdit(loc)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-800 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDeleteLocation(loc.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Add/Edit Location Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {editingId ? 'Edit Location' : 'Add New Location'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Location Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Harbor Campus Annex"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Address *</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, building, floor"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Assign Vendors
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {vendorNames.map((vName) => (
                    <label
                      key={vName}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={form.assignedVendors.includes(vName)}
                        onChange={() => toggleVendorInForm(vName)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-700"
                      />
                      {vName}
                    </label>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-700"
                />
                Branch is active
              </label>

              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <Button type="button" variant="secondary" size="md" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md">
                  {editingId ? 'Save Location' : 'Create Location'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
