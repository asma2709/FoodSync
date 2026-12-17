import { useState } from 'react'
import { Tag, Plus, Trash2 } from 'lucide-react'
import { Button } from '../../components/common/Button'

export function VendorOffersView({ offers, onAddOffer, onToggleOffer, onDeleteOffer }) {
  const [form, setForm] = useState({
    title: '',
    code: '',
    discount: '15',
    validUntil: '2026-12-31',
  })
  const [error, setError] = useState('')

  function handleCreate(e) {
    e.preventDefault()
    const pct = Number(form.discount)
    if (!form.title.trim() || !form.code.trim() || Number.isNaN(pct) || pct <= 0 || pct > 90) {
      setError('Enter a title, promo code, and discount between 1% and 90%.')
      return
    }
    setError('')
    onAddOffer({
      title: form.title.trim(),
      code: form.code.trim().toUpperCase(),
      discount: pct,
      validUntil: form.validUntil,
    })
    setForm({ title: '', code: '', discount: '15', validUntil: '2026-12-31' })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Offers &amp; Discounts
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create promotional codes and manage active kitchen discounts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Create Offer Form */}
        <form
          onSubmit={handleCreate}
          className="xl:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4 h-fit"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">Create New Offer</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Offer Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. 15% Off South Indian Meals"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Promo Code</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="KOVAI15"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm uppercase focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Discount (%)</label>
              <input
                type="number"
                min={1}
                max={90}
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Valid Until</label>
            <input
              type="date"
              value={form.validUntil}
              onChange={(e) => setForm({ ...form, validUntil: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

          <Button type="submit" variant="primary" size="md" className="w-full">
            <Plus className="h-4 w-4" />
            Create Promotional Offer
          </Button>
        </form>

        {/* Offers List */}
        <div className="xl:col-span-7 space-y-4">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.code}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    {offer.discount}% OFF
                  </span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-slate-900">
                  {offer.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Valid until {offer.validUntil}</p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => onToggleOffer(offer.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    offer.active
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {offer.active ? 'Active' : 'Paused'}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteOffer(offer.id)}
                  aria-label={`Delete ${offer.code}`}
                  className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
