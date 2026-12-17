import { useState } from 'react'
import { Plus, Search, Pencil, Trash2, X, Clock, AlertCircle } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { formatINR } from '../../utils/currency'

const MENU_CATEGORIES = [
  'All',
  'Tiffin & Idli',
  'Dosa & Roast',
  'Meals & Rice',
  'Biryani & Non-Veg',
  'Parotta & Sides',
  'Beverages',
]

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category: 'Tiffin & Idli',
  isVeg: true,
  prepTime: '12 min',
  stockQuantity: '25',
  available: true,
  image: '/images/hero-meals.jpg',
}

export function VendorMenuView({
  menuItems,
  loading = false,
  apiError = '',
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  onToggleAvailability,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [actionError, setActionError] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter
    const matchesType =
      typeFilter === 'All' ||
      (typeFilter === 'Veg' && item.isVeg) ||
      (typeFilter === 'Non-Veg' && !item.isVeg)
    return matchesSearch && matchesCat && matchesType
  })

  function openAddModal() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setFormError('')
    setModalOpen(true)
  }

  function openEditModal(item) {
    setEditingId(item.id)
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      category: item.category,
      isVeg: item.isVeg,
      prepTime: item.prepTime,
      stockQuantity: String(item.stockQuantity ?? 25),
      available: item.available,
      image: item.image,
    })
    setFormError('')
    setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const parsedPrice = Number(form.price)
    const parsedStock = Number(form.stockQuantity)
    if (
      !form.name.trim() ||
      !form.description.trim() ||
      Number.isNaN(parsedPrice) ||
      parsedPrice <= 0 ||
      Number.isNaN(parsedStock) ||
      parsedStock < 0
    ) {
      setFormError('Provide a valid food name, description, positive price, and stock quantity.')
      return
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: parsedPrice,
      category: form.category,
      isVeg: form.isVeg,
      prepTime: form.prepTime.trim() || '12 min',
      stockQuantity: parsedStock,
      available: form.available,
      image: form.image.trim() || '/images/hero-meals.jpg',
    }

    setSaving(true)
    setFormError('')
    try {
      if (editingId) {
        await onUpdateMenuItem(editingId, payload)
      } else {
        await onAddMenuItem(payload)
      }
      setModalOpen(false)
    } catch (err) {
      setFormError(err.message || 'Failed to save menu item.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    setActionError('')
    try {
      await onDeleteMenuItem(id)
      setConfirmDeleteId(null)
    } catch (err) {
      setActionError(err.message || 'Failed to delete item.')
    }
  }

  async function handleToggle(id) {
    setActionError('')
    try {
      await onToggleAvailability(id)
    } catch (err) {
      setActionError(err.message || 'Failed to update availability.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Manage Menu</h1>
          <p className="mt-1 text-sm text-slate-600">
            Add, edit, or toggle availability for dishes in your MongoDB Atlas menu.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Food Item
        </Button>
      </div>

      {(apiError || actionError) && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{apiError || actionError}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu items..."
              className="w-full rounded-xl border border-slate-200 py-2 pr-3 pl-10 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Veg', 'Non-Veg'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  typeFilter === t
                    ? 'bg-[#282C3F] text-white'
                    : 'border border-[#E9E9EB] bg-white text-[#282C3F] hover:border-[#FC8019]/50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#E9E9EB] pt-3">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1 text-xs font-bold cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#FC8019] text-white'
                  : 'bg-[#F8F8F8] text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-slate-900">No menu items found</p>
          <p className="mt-1 text-xs text-slate-500">
            Click &ldquo;Add Food Item&rdquo; to create your first dish.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:border-emerald-200 hover:shadow-md"
            >
              <div className="relative h-44 bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-meals.jpg'
                  }}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs">
                  {item.category} • {item.isVeg ? 'Veg' : 'Non-Veg'}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-bold text-white">
                  {formatINR(item.price)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h2 className="font-display text-base font-bold text-slate-900">{item.name}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {item.prepTime} • {item.stockQuantity ?? 25} in stock
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors ${
                      item.available
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                    }`}
                  >
                    {item.available ? 'Available' : 'Unavailable'}
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-800 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-[#E23744] hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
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
                {editingId ? 'Edit Food Item' : 'Add New Food Item'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Food Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Madurai Ghee Roast"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Description *</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Key ingredients and dietary highlights"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Price (₹) *</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="95"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Stock Qty *</label>
                  <input
                    type="number"
                    min="0"
                    value={form.stockQuantity}
                    onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Prep Time</label>
                  <input
                    type="text"
                    value={form.prepTime}
                    onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
                    placeholder="12 min"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    {MENU_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Dietary Type</label>
                  <select
                    value={form.isVeg ? 'veg' : 'nonveg'}
                    onChange={(e) => setForm({ ...form, isVeg: e.target.value === 'veg' })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="veg">Veg</option>
                    <option value="nonveg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Image URL</label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/images/hero-meals.jpg"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(e) => setForm({ ...form, available: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-700"
                />
                Available for ordering
              </label>

              {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <Button type="button" variant="secondary" size="md" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Dish'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Dialog */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#282C3F]/50 backdrop-blur-xs"
            onClick={() => setConfirmDeleteId(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm rounded-3xl border border-[#E9E9EB] bg-white p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#282C3F]">Delete Dish?</h3>
            <p className="mt-2 text-xs text-[#686B78]">
              This will permanently remove the dish from your MongoDB Atlas menu.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </Button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteId)}
                className="rounded-xl bg-[#E23744] px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
