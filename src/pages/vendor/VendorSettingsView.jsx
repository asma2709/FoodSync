import { useState } from 'react'
import { Store, User, Mail, Phone, Clock, MapPin, CheckCircle2 } from 'lucide-react'
import { Button } from '../../components/common/Button'

export function VendorSettingsView({ settings, onSaveSettings }) {
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSaveSettings(form)
      setSaved(true)
    } catch (err) {
      setError(err.message || 'Failed to save store settings.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Store Settings</h1>
        <p className="mt-1 text-sm text-slate-600">
          Update your vendor profile, store description, contact details, and operating hours.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <User className="h-3.5 w-3.5 text-emerald-700" />
              Vendor Profile Name
            </label>
            <input
              type="text"
              value={form.ownerName}
              onChange={(e) => {
                setForm({ ...form, ownerName: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Store className="h-3.5 w-3.5 text-emerald-700" />
              Store Name
            </label>
            <input
              type="text"
              value={form.storeName}
              onChange={(e) => {
                setForm({ ...form, storeName: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Store Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => {
              setForm({ ...form, description: e.target.value })
              setSaved(false)
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Mail className="h-3.5 w-3.5 text-emerald-700" />
              Contact Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              Contact Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Clock className="h-3.5 w-3.5 text-emerald-700" />
              Operating Hours
            </label>
            <input
              type="text"
              value={form.hours}
              onChange={(e) => {
                setForm({ ...form, hours: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-emerald-700" />
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => {
                setForm({ ...form, location: e.target.value })
                setSaved(false)
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {error ? (
            <span className="text-xs font-semibold text-rose-600">{error}</span>
          ) : saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Store settings saved to MongoDB Atlas.
            </span>
          ) : (
            <span className="text-xs text-slate-400">Synced with your vendor store profile.</span>
          )}

          <Button type="submit" variant="primary" size="md" disabled={saving}>
            {saving ? 'Saving...' : 'Save Store Settings'}
          </Button>
        </div>
      </form>
    </div>
  )
}
