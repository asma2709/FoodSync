import { Navigate } from 'react-router-dom'
import { ShieldAlert, ArrowRight } from 'lucide-react'
import { useFoodSync } from '../../context/FoodSyncContext'
import { Button } from '../common/Button'

const ROLE_HOME = {
  customer: '/dashboard',
  vendor: '/vendor/dashboard',
  org_admin: '/organization/dashboard',
}

export function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser, logout } = useFoodSync()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    const homePath = ROLE_HOME[currentUser.role] || '/'
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF9] px-4">
        <div className="max-w-md w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-display text-xl font-extrabold text-slate-900">
            Unauthorized Role Access
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            You are signed in as <span className="font-semibold">{currentUser.fullName}</span> (
            <span className="font-semibold">{currentUser.role}</span>), which does not have access
            to this dashboard.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button variant="primary" size="md" to={homePath}>
              Go to My Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="md"
              to="/login"
              onClick={() => logout()}
            >
              Switch Account
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return children
}
