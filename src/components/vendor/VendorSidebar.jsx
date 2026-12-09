import { NavLink, useNavigate } from 'react-router-dom'
import { useFoodSync } from '../../context/FoodSyncContext'
import {
  LayoutDashboard,
  UtensilsCrossed,
  ClipboardList,
  History,
  Boxes,
  Percent,
  MessageSquareHeart,
  BarChart3,
  Settings,
  LogOut,
  X,
} from 'lucide-react'
import { Logo } from '../common/Logo'

export function VendorSidebar({ mobileOpen, onClose, pendingCount = 0 }) {
  const navigate = useNavigate()
  const { logout } = useFoodSync()

  const NAV_ITEMS = [
    { label: 'Overview', to: '/vendor/dashboard', icon: LayoutDashboard, end: true },
    { label: 'Manage Menu', to: '/vendor/dashboard/menu', icon: UtensilsCrossed },
    {
      label: 'Orders',
      to: '/vendor/dashboard/orders',
      icon: ClipboardList,
      badge: pendingCount > 0 ? pendingCount : null,
    },
    { label: 'Order History', to: '/vendor/dashboard/history', icon: History },
    { label: 'Inventory & Availability', to: '/vendor/dashboard/inventory', icon: Boxes },
    { label: 'Offers & Discounts', to: '/vendor/dashboard/offers', icon: Percent },
    { label: 'Customer Reviews', to: '/vendor/dashboard/reviews', icon: MessageSquareHeart },
    { label: 'Sales Analytics', to: '/vendor/dashboard/analytics', icon: BarChart3 },
    { label: 'Store Settings', to: '/vendor/dashboard/settings', icon: Settings },
  ]

  const linkClasses = ({ isActive }) =>
    `flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
      isActive
        ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-900/15'
        : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-800'
    }`

  const content = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200/80 px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-2 pb-5 border-b border-slate-100">
          <div>
            <Logo />
            <span className="mt-1 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              Vendor Portal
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

        <nav className="mt-4 space-y-1" aria-label="Vendor Dashboard">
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

      <div className="border-t border-slate-100 pt-4">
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
