import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  HeartPulse,
  Building2,
  ShoppingBag,
  Factory,
  Home,
  Mail,
  MapPin,
  GitBranch,
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
} from 'lucide-react'
import { Logo } from '../components/common/Logo'
import { Badge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { FormField } from '../components/common/FormField'
import { validateEmail, validateRequired } from '../utils/validation'
import { useFoodSync } from '../context/FoodSyncContext'

const ORGANIZATION_TYPES = [
  {
    id: 'education',
    name: 'Education',
    subtitle: 'Schools, colleges & campus dining',
    icon: GraduationCap,
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    subtitle: 'Hospitals, clinics & patient nutrition',
    icon: HeartPulse,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    subtitle: 'Offices, tech campuses & team meals',
    icon: Building2,
  },
  {
    id: 'retail',
    name: 'Retail / Shopping Mall',
    subtitle: 'Food courts, grocers & grab-and-go',
    icon: ShoppingBag,
  },
  {
    id: 'industrial',
    name: 'Industrial',
    subtitle: 'Plants, warehouses & shift canteens',
    icon: Factory,
  },
  {
    id: 'residential',
    name: 'Residential Community',
    subtitle: 'Co-living, townships & senior living',
    icon: Home,
  },
]

export function OrganizationSetupPage() {
  const [form, setForm] = useState({
    orgName: '',
    orgType: '',
    orgEmail: '',
    location: '',
    branches: '1',
  })
  const [errors, setErrors] = useState({})
  const { completeOrganizationSetup, currentUser } = useFoodSync()
  const navigate = useNavigate()

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    const branchNum = Number(form.branches)
    const branchError = !form.branches
      ? 'Number of branches is required.'
      : Number.isNaN(branchNum) || !Number.isInteger(branchNum) || branchNum < 1
        ? 'Enter a whole number of at least 1 branch.'
        : ''

    const nextErrors = {
      orgName: validateRequired(form.orgName, 'Organization name'),
      orgType: form.orgType ? '' : 'Please select an organization type.',
      orgEmail: validateEmail(form.orgEmail),
      location: validateRequired(form.location, 'Location'),
      branches: branchError,
    }

    setErrors(nextErrors)
    const hasError = Object.values(nextErrors).some(Boolean)
    if (hasError) return

    const selectedType = ORGANIZATION_TYPES.find((t) => t.id === form.orgType)
    completeOrganizationSetup({
      orgName: form.orgName,
      orgTypeLabel: selectedType?.name || 'Corporate',
      orgEmail: form.orgEmail,
      location: form.location,
      branches: form.branches,
    })

    if (currentUser?.role === 'org_admin') {
      navigate('/organization/dashboard', { replace: true })
    } else {
      navigate('/login', { replace: true })
    }
  }

  const selectedOrgType = ORGANIZATION_TYPES.find((t) => t.id === form.orgType)

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9]">
      {/* Minimal SaaS onboarding header */}
      <header className="border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              to="/login"
              className="text-slate-600 transition-colors hover:text-emerald-700"
            >
              Sign In
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-3xl">
          {/* Page heading */}
          <div className="text-center">
            <Badge tone="emerald" className="mb-3">
              Organization Onboarding
            </Badge>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Set up your organization profile
            </h1>
            <p className="mx-auto mt-2.5 max-w-xl text-sm sm:text-base text-slate-600">
              Tailor FoodSync’s dietary policies, vendor routing, and demand forecasting to your
              sector and branch footprint.
            </p>
          </div>

          {/* Onboarding Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-9 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9 space-y-7"
          >
            {/* Organization Type Cards */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Organization Type <span className="text-emerald-700">*</span>
                </span>
                {selectedOrgType && (
                  <span className="text-xs font-semibold text-emerald-700">
                    Selected: {selectedOrgType.name}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ORGANIZATION_TYPES.map((sector) => {
                  const Icon = sector.icon
                  const isSelected = form.orgType === sector.id
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => updateField('orgType', sector.id)}
                      aria-pressed={isSelected}
                      className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/75 shadow-sm'
                          : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-xs'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                            isSelected
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        {isSelected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>

                      <span className="mt-3 font-display text-sm font-bold text-slate-900">
                        {sector.name}
                      </span>
                      <span className="mt-0.5 text-xs leading-snug text-slate-500">
                        {sector.subtitle}
                      </span>
                    </button>
                  )
                })}
              </div>

              {errors.orgType && (
                <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.orgType}</span>
                </p>
              )}
            </div>

            {/* Organization Details */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                id="org-name"
                label="Organization Name"
                value={form.orgName}
                onChange={(e) => updateField('orgName', e.target.value)}
                placeholder="e.g. Metro Health Systems"
                icon={Building2}
                error={errors.orgName}
                required
              />

              <FormField
                id="org-email"
                label="Organization Email"
                type="email"
                value={form.orgEmail}
                onChange={(e) => updateField('orgEmail', e.target.value)}
                placeholder="ops@organization.com"
                icon={Mail}
                error={errors.orgEmail}
                required
              />

              <FormField
                id="org-location"
                label="Primary Location"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="City, State / Region"
                icon={MapPin}
                error={errors.location}
                required
              />

              <FormField
                id="org-branches"
                label="Number of Branches"
                type="number"
                min={1}
                max={5000}
                value={form.branches}
                onChange={(e) => updateField('branches', e.target.value)}
                placeholder="1"
                icon={GitBranch}
                error={errors.branches}
                required
              />
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/register"
                className="text-center text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                ← Back to Registration
              </Link>

              <Button type="submit" variant="primary" size="lg">
                Continue to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
