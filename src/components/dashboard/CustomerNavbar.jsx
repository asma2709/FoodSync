import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu,
  Search,
  MapPin,
  Bell,
  ShoppingCart,
  ChevronDown,
  UserCircle,
  LogOut,
  Home,
} from 'lucide-react'
import { useFoodSync } from '../../context/FoodSyncContext'

const SAMPLE_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'CAMPUS20 Offer Active',
    detail: '20% off plant-forward bowls until 2:00 PM today.',
    time: '12m ago',
  },
  {
    id: 'n2',
    title: 'Group Session SYNC-482',
    detail: 'Maya Lin added Miso-Glazed Tofu Bowl to Thursday Lunch.',
    time: '38m ago',
  },
]

export function CustomerNavbar({
  onOpenMobileMenu,
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  cartCount,
  onOpenCart,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const navigate = useNavigate()
  const { currentUser, locations, logout } = useFoodSync()

  const activeLocations = locations.filter((l) => l.active)
  const initials = (currentUser?.fullName || 'Aarav Sharma')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search food, bowls, or vendors..."
              aria-label="Search food and vendors"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:flex items-center">
            <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-emerald-700" />
            <select
              value={selectedLocation}
              onChange={(e) => onLocationChange(e.target.value)}
              aria-label="Select organization or location"
              className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-9 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-300 focus:border-emerald-600 focus:outline-none cursor-pointer"
            >
              {activeLocations.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400" />
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-700 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev)
                setProfileOpen(false)
              }}
              aria-label="Notifications"
              className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                  Notifications
                </p>
                <div className="mt-2 space-y-2">
                  {SAMPLE_NOTIFICATIONS.map((n) => (
                    <div key={n.id} className="rounded-xl bg-slate-50 p-2.5 text-xs">
                      <div className="flex items-center justify-between font-semibold text-slate-900">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="mt-1 text-slate-600">{n.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev)
                setNotifOpen(false)
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pr-2.5 pl-1.5 text-left transition-colors hover:border-emerald-300 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-700 font-display text-xs font-bold text-white">
                {initials}
              </span>
              <span className="hidden sm:block text-xs font-semibold text-slate-800">
                {currentUser?.fullName?.split(' ')[0] || 'Aarav'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl text-xs">
                <div className="border-b border-slate-100 px-3 py-2">
                  <p className="font-bold text-slate-900">
                    {currentUser?.fullName || 'Aarav Sharma'}
                  </p>
                  <p className="text-slate-500 truncate">{currentUser?.email}</p>
                </div>
                <div className="mt-1 space-y-1">
                  <Link
                    to="/dashboard/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <UserCircle className="h-4 w-4" />
                    My Profile
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <Home className="h-4 w-4" />
                    Landing Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      logout()
                      navigate('/login')
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
