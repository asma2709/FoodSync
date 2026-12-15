import { NavLink, useNavigate } from 'react-router-dom'
import { useFoodSync } from '../../context/FoodSyncContext'
import {
  LayoutDashboard,
  Compass,
  Bot,
  Users,
  ShoppingBag,
  Heart,
  Tag,
  UserCircle,
  LogOut,
  X,
} from 'lucide-react'
import { Logo } from '../common/Logo'

const NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Explore Food', to: '/dashboard/explore', icon: Compass },
  { label: 'AI Food Assistant', to: '/dashboard/assistant', icon: Bot },
  { label: 'Group Food Planner', to: '/dashboard/group-planner', icon: Users },
  { label: 'My Orders', to: '/dashboard/orders', icon: ShoppingBag },
  { label: 'Favorites', to: '/dashboard/favorites', icon: Heart },
  { label: 'Offers', to: '/dashboard/offers', icon: Tag },
  { label: 'Profile', to: '/dashboard/profile', icon: UserCircle },
]

export function CustomerSidebar({ mobileOpen, onClose }) {
  const navigate = useNavigate()
  const { logout } = useFoodSync()

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
      isActive
        ? 'bg-[#FC8019] text-white shadow-sm shadow-orange-500/20'
        : 'text-[#686B78] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
    }`

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E9E9EB] px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-2 pb-6 border-b border-[#E9E9EB]">
          <Logo />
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

        <nav className="mt-5 space-y-1" aria-label="Customer Dashboard">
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
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-[#E9E9EB] pt-4">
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
      <aside className="hidden lg:block lg:w-64 lg:shrink-0">{sidebarContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#282C3F]/50 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
