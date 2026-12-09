import { useState } from 'react'
import { Building2, Mail, Phone, Globe, MapPin, CheckCircle2, Pencil } from 'lucide-react'
import { Button } from '../../components/common/Button'

const SECTOR_OPTIONS = [
  'Education',
  'Healthcare',
  'Corporate',
  'Corporate & Healthcare',
  'Retail / Shopping Mall',
  'Industrial',
  'Residential Community',
]

export function OrgProfileView({ profile, onSaveProfile }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    onSaveProfile(form)
    setEditing(false)
    setSaved(true)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Organization Profile
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage organization identity, sector classification, and contact details.
          </p>
        </div>

        {!editing && (
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              setForm(profile)
              setEditing(true)
              setSaved(false)
            }}
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Profile
          </Button>
        )}
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6"
      >
        {/* Logo & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-100 pb-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-600 font-display text-xl font-extrabold text-white shadow-sm">
            {profile.logoInitials}
          </div>
          <div className="flex-1">
            {editing ? (
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 font-display text-lg font-bold text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                {profile.name}
              </h2>
            )}
            <p className="mt-1 text-xs font-semibold text-emerald-700">{profile.sector}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Building2 className="h-3.5 w-3.5 text-emerald-700" />
              Sector Type
            </label>
            {editing ? (
              <select
                value={form.sector}
                onChange={(e) => setForm({ ...form, sector: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {SECTOR_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            ) : (
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{profile.sector}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Mail className="h-3.5 w-3.5 text-emerald-700" />
              Contact Email
            </label>
            {editing ? (
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{profile.email}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              Phone Number
            </label>
            {editing ? (
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{profile.phone}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Globe className="h-3.5 w-3.5 text-emerald-700" />
              Website
            </label>
            {editing ? (
              <input
                type="url"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{profile.website}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-emerald-700" />
              Headquarters
            </label>
            {editing ? (
              <input
                type="text"
                value={form.headquarters}
                onChange={(e) => setForm({ ...form, headquarters: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {profile.headquarters}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600">Description</label>
            {editing ? (
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            ) : (
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {profile.description}
              </p>
            )}
          </div>
        </div>

        {editing && (
          <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
            <Button type="button" variant="secondary" size="md" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Save Changes
            </Button>
          </div>
        )}

        {saved && !editing && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            Organization profile saved in local frontend state.
          </div>
        )}
      </form>
    </div>
  )
}
