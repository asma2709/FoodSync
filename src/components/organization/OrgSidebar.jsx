import { NavLink, useNavigate } from 'react-router-dom'
import { useFoodSync } from '../../context/FoodSyncContext'
import {
  LayoutDashboard,
  Building2,
  MapPin,
  Users,
  Store,
  ShieldCheck,
  Utensils,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  X,
} from 'lucide-react'
import { Logo } from '../common/Logo'

export function OrgSidebar({ mobileOpen, onClose, pendingApprovalsCount = 0 }) {
  const navigate = useNavigate()
  const { logout } = useFoodSync()

  const NAV_ITEMS = [
    { label: 'Overview', to: '/organization/dashboard', icon: LayoutDashboard, end: true },
    { label: 'Organization Profile', to: '/organization/dashboard/profile', icon: Building2 },
    { label: 'Locations / Branches', to: '/organization/dashboard/locations', icon: MapPin },
    { label: 'Members Management', to: '/organization/dashboard/members', icon: Users },
    { label: 'Vendor Management', to: '/organization/dashboard/vendors', icon: Store },
    {
      label: 'Vendor Approvals',
      to: '/organization/dashboard/approvals',
      icon: ShieldCheck,
      badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : null,
    },
    { label: 'Food Services', to: '/organization/dashboard/services', icon: Utensils },
    { label: 'Orders Overview', to: '/organization/dashboard/orders', icon: ClipboardList },
    { label: 'Reports & Analytics', to: '/organization/dashboard/reports', icon: BarChart3 },
    { label: 'Settings', to: '/organization/dashboard/settings', icon: Settings },
  ]

  const linkClasses = ({ isActive }) =>
    `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
      isActive
        ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-900/15'
        : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-800'
    }`

  const content = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200/80 px-4 py-5">
      <div className="overflow-y-auto">
        <div className="flex items-center justify-between px-2 pb-5 border-b border-slate-100">
          <div>
            <Logo />
            <span className="mt-1 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              Organization Admin
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="mt-4 space-y-1" aria-label="Organization Admin Dashboard">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={linkClasses}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-slate-100 pt-4 mt-2">
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose()
            logout()
            navigate('/login')
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:shrink-0">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  )
}
