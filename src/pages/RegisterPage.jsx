import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  Phone,
  Lock,
  Store,
  Building2,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'
import { AuthLayout } from '../components/auth/AuthLayout'
import { FormField } from '../components/common/FormField'
import { Button } from '../components/common/Button'
import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired,
} from '../utils/validation'
import { useFoodSync } from '../context/FoodSyncContext'

const ACCOUNT_TYPES = [
  {
    id: 'customer',
    label: 'Customer',
    description: 'Discover meals & join group plans',
    icon: User,
  },
  {
    id: 'vendor',
    label: 'Food Vendor',
    description: 'Manage menus & demand forecasts',
    icon: Store,
  },
  {
    id: 'org_admin',
    label: 'Organization Admin',
    description: 'Configure sectors, rules & budgets',
    icon: Building2,
  },
]

export function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    accountType: 'customer',
    termsAccepted: false,
  })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register } = useFoodSync()
  const navigate = useNavigate()

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
    if (submitError) setSubmitError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const confirmError = !form.confirmPassword
      ? 'Please confirm your password.'
      : form.confirmPassword !== form.password
        ? 'Passwords do not match.'
        : ''

    const nextErrors = {
      fullName: validateRequired(form.fullName, 'Full name'),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      password: validatePassword(form.password, 8),
      confirmPassword: confirmError,
      termsAccepted: form.termsAccepted
        ? ''
        : 'You must accept the Terms & Conditions to continue.',
    }

    setErrors(nextErrors)

    const hasError = Object.values(nextErrors).some(Boolean)
    if (hasError) return

    setIsSubmitting(true)
    const result = await register(form)
    setIsSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error)
      return
    }

    if (form.accountType === 'org_admin') {
      navigate('/organization/setup', { replace: true })
    } else if (form.accountType === 'vendor') {
      navigate('/vendor/dashboard', { replace: true })
    } else {
      navigate('/dashboard', { replace: true })
    }
  }

  return (
    <AuthLayout
      badgeText="Create Account"
      title="Join the FoodSync ecosystem"
      subtitle="Register as a diner, culinary vendor, or organization administrator."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Account Type Selection */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Account Type <span className="text-emerald-700">*</span>
          </span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ACCOUNT_TYPES.map((type) => {
              const Icon = type.icon
              const selected = form.accountType === type.id
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => updateField('accountType', type.id)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      selected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-2 text-xs font-bold text-slate-900 leading-tight">
                    {type.label}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {type.description}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <FormField
          id="register-name"
          label="Full Name"
          value={form.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          placeholder="Jordan Patel"
          icon={User}
          autoComplete="name"
          error={errors.fullName}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="register-email"
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="jordan@company.com"
            icon={Mail}
            autoComplete="email"
            error={errors.email}
            required
          />

          <FormField
            id="register-phone"
            label="Phone Number"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+1 (555) 234-5678"
            icon={Phone}
            autoComplete="tel"
            error={errors.phone}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="register-password"
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            placeholder="Min. 8 characters"
            icon={Lock}
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <FormField
            id="register-confirm-password"
            label="Confirm Password"
            type="password"
            value={form.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
            placeholder="Re-enter password"
            icon={Lock}
            autoComplete="new-password"
            error={errors.confirmPassword}
            required
          />
        </div>

        {/* Terms & Conditions */}
        <div className="space-y-1.5 pt-1">
          <label className="inline-flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.termsAccepted}
              onChange={(e) => updateField('termsAccepted', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500"
            />
            <span>
              I agree to the{' '}
              <span className="font-semibold text-slate-800">Terms of Service</span> and{' '}
              <span className="font-semibold text-slate-800">Privacy Policy</span>.
            </span>
          </label>
          {errors.termsAccepted && (
            <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.termsAccepted}</span>
            </p>
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{submitError}</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full mt-2"
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
