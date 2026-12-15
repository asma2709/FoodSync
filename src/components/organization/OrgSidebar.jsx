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
    `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
      isActive
        ? 'bg-[#FC8019] text-white shadow-sm shadow-orange-500/20'
        : 'text-[#686B78] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
    }`

  const content = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E9E9EB] px-4 py-5">
      <div className="overflow-y-auto">
        <div className="flex items-center justify-between px-2 pb-5 border-b border-[#E9E9EB]">
          <div>
            <Logo />
            <span className="mt-1.5 inline-block rounded-md bg-[#FFF3E8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019]">
              Organization Admin
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F8F8F8] lg:hidden"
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
                  <span className="rounded-full bg-[#282C3F] px-2 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-[#E9E9EB] pt-4 mt-2">
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose()
            logout()
            navigate('/login')
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#E23744] transition-colors hover:bg-rose-50 cursor-pointer"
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
            className="fixed inset-0 bg-[#282C3F]/50 backdrop-blur-xs"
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
