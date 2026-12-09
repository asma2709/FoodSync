import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Info, AlertCircle } from 'lucide-react'
import { AuthLayout } from '../components/auth/AuthLayout'
import { FormField } from '../components/common/FormField'
import { Button } from '../components/common/Button'
import { validateEmail, validatePassword } from '../utils/validation'
import { useFoodSync } from '../context/FoodSyncContext'

const ROLE_ROUTES = {
  customer: '/dashboard',
  vendor: '/vendor/dashboard',
  org_admin: '/organization/dashboard',
}

const DEMO_ACCOUNTS = [
  { label: 'Customer', email: 'customer@foodsync.io', password: 'password123' },
  { label: 'Vendor', email: 'vendor@foodsync.io', password: 'password123' },
  { label: 'Org Admin', email: 'admin@foodsync.io', password: 'password123' },
]

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useFoodSync()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password, 6),
    }

    setErrors(nextErrors)
    setAuthError('')

    if (nextErrors.email || nextErrors.password) {
      setNotice('')
      return
    }

    setIsSubmitting(true)
    const result = await login({ email, password })
    setIsSubmitting(false)

    if (!result.ok) {
      setAuthError(result.error)
      setNotice('')
      return
    }

    navigate(ROLE_ROUTES[result.user.role] || '/dashboard', { replace: true })
  }

  function handleForgotPassword() {
    setAuthError('')
    setNotice(
      'Password recovery UI preview: reset links will be dispatched once the backend auth service is connected.'
    )
  }

  function handleGooglePreview() {
    setAuthError('')
    setNotice(
      'Google Sign-In is currently a visual UI preview. OAuth will be enabled in the backend integration phase.'
    )
  }

  return (
    <AuthLayout
      badgeText="Portal Sign In"
      title="Welcome back to FoodSync"
      subtitle="Sign in to access your multi-sector dining, planning, or vendor intelligence workspace."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="login-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
            if (authError) setAuthError('')
          }}
          placeholder="you@organization.com"
          icon={Mail}
          autoComplete="email"
          error={errors.email}
          required
        />

        <FormField
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
            if (authError) setAuthError('')
          }}
          placeholder="Enter your password"
          icon={Lock}
          autoComplete="current-password"
          error={errors.password}
          required
        />

        <div className="flex items-center justify-between pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500"
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer focus:outline-none"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full mt-2"
        >
          {isSubmitting ? 'Signing In...' : 'Sign In'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {authError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs leading-relaxed text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{authError}</span>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs leading-relaxed text-emerald-900"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{notice}</span>
        </div>
      )}

      {/* Prototype Demo Quick-Fill */}
      <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Prototype Demo Accounts (localStorage)
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.label}
              type="button"
              onClick={() => {
                setEmail(acc.email)
                setPassword(acc.password)
                setErrors({})
                setAuthError('')
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-800 cursor-pointer"
            >
              Use {acc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      {/* Visual-only Google Sign-In UI */}
      <button
        type="button"
        onClick={handleGooglePreview}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12Z"
          />
          <path
            fill="#34A853"
            d="M3.6 7.4l3.2 2.4C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.4Z"
          />
          <path
            fill="#FBBC05"
            d="M12 21.5c2.6 0 4.8-.9 6.4-2.4l-3-2.4c-.8.6-1.9 1.1-3.4 1.1-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5c1.5 3 4.7 5.3 8.8 5.3Z"
          />
          <path
            fill="#4285F4"
            d="M21.1 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2.1 2.9l3 2.4c1.8-1.6 2.7-4 2.7-7.6Z"
          />
        </svg>
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
