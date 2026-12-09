import { useState } from 'react'
import { Clock, Shield, Bell, CheckCircle2 } from 'lucide-react'
import { Button } from '../../components/common/Button'

export function OrgSettingsView({ settings, onSaveSettings }) {
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    onSaveSettings(form)
    setSaved(true)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Organization Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure operating hours, role permissions, and compliance notifications.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6"
      >
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5 text-emerald-700" />
            Default Operating Hours
          </label>
          <input
            type="text"
            value={form.operatingHours}
            onChange={(e) => {
              setForm({ ...form, operatingHours: e.target.value })
              setSaved(false)
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
          />
        </div>

        {/* Access Permissions */}
        <div className="border-t border-slate-100 pt-5 space-y-3">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Shield className="h-3.5 w-3.5 text-emerald-700" />
            Access Permissions
          </p>

          {[
            {
              key: 'siteCoordinatorApproveOrders',
              label: 'Allow Site Coordinators to approve local branch orders',
            },
            {
              key: 'departmentLeadManageBudgets',
              label: 'Allow Department Leads to manage team meal stipends',
            },
            {
              key: 'membersCreateGroupSessions',
              label: 'Allow Members to create shared Group Food Planner sessions',
            },
          ].map((perm) => (
            <label
              key={perm.key}
              className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={form.rolePermissions[perm.key]}
                onChange={(e) => {
                  setForm({
                    ...form,
                    rolePermissions: {
                      ...form.rolePermissions,
                      [perm.key]: e.target.checked,
                    },
                  })
                  setSaved(false)
                }}
                className="h-4 w-4 rounded border-slate-300 text-emerald-700"
              />
              {perm.label}
            </label>
          ))}
        </div>

        {/* Notifications */}
        <div className="border-t border-slate-100 pt-5 space-y-3">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Bell className="h-3.5 w-3.5 text-emerald-700" />
            Notification Settings
          </p>

          {[
            { key: 'vendorApplicationAlerts', label: 'Notify admins on new vendor applications' },
            { key: 'dailySummaryDigest', label: 'Send daily branch order & waste summary' },
            { key: 'lowComplianceWarnings', label: 'Alert on allergen or dietary rule warnings' },
          ].map((n) => (
            <label
              key={n.key}
              className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={form.notifications[n.key]}
                onChange={(e) => {
                  setForm({
                    ...form,
                    notifications: {
                      ...form.notifications,
                      [n.key]: e.target.checked,
                    },
                  })
                  setSaved(false)
                }}
                className="h-4 w-4 rounded border-slate-300 text-emerald-700"
              />
              {n.label}
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Settings saved in local UI state.
            </span>
          ) : (
            <span className="text-xs text-slate-400">Frontend preview preferences.</span>
          )}

          <Button type="submit" variant="primary" size="md">
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  )
}
