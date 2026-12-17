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
  const initials = (currentUser?.fullName || 'Karthik Subramanian')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <header className="sticky top-0 z-30 border-b border-[#E9E9EB] bg-white/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-[#E9E9EB] p-2 text-[#282C3F] hover:bg-[#F8F8F8] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#686B78]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dishes, bowls, or kitchens..."
              aria-label="Search food and vendors"
              className="w-full rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] py-2 pr-4 pl-10 text-sm text-[#282C3F] placeholder:text-[#93959F] transition-all focus:border-[#FC8019] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FC8019]/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:flex items-center">
            <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-[#FC8019]" />
            <select
              value={selectedLocation}
              onChange={(e) => onLocationChange(e.target.value)}
              aria-label="Select organization or location"
              className="appearance-none rounded-xl border border-[#E9E9EB] bg-white py-2 pr-8 pl-9 text-xs font-bold text-[#282C3F] transition-colors hover:border-[#FC8019]/50 focus:border-[#FC8019] focus:outline-none cursor-pointer"
            >
              {activeLocations.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#686B78]" />
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center rounded-xl border border-[#E9E9EB] bg-white p-2 text-[#282C3F] transition-colors hover:border-[#FC8019]/50 hover:bg-[#FFF3E8] cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FC8019] px-1 text-[10px] font-bold text-white">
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
              className="relative inline-flex items-center justify-center rounded-xl border border-[#E9E9EB] bg-white p-2 text-[#282C3F] transition-colors hover:border-[#FC8019]/50 hover:bg-[#FFF3E8] cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#FC8019]" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#E9E9EB] bg-white p-3 shadow-xl">
                <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-[#686B78] border-b border-[#E9E9EB]">
                  Notifications
                </p>
                <div className="mt-2 space-y-2">
                  {SAMPLE_NOTIFICATIONS.map((n) => (
                    <div key={n.id} className="rounded-xl bg-[#F8F8F8] p-2.5 text-xs">
                      <div className="flex items-center justify-between font-bold text-[#282C3F]">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-[#93959F]">{n.time}</span>
                      </div>
                      <p className="mt-1 text-[#686B78]">{n.detail}</p>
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
              className="flex items-center gap-2 rounded-xl border border-[#E9E9EB] bg-white py-1.5 pr-2.5 pl-1.5 text-left transition-colors hover:border-[#FC8019]/50 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FC8019] font-display text-xs font-bold text-white">
                {initials}
              </span>
              <span className="hidden sm:block text-xs font-bold text-[#282C3F]">
                {currentUser?.fullName?.split(' ')[0] || 'Karthik'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#686B78]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-[#E9E9EB] bg-white p-2 shadow-xl text-xs">
                <div className="border-b border-[#E9E9EB] px-3 py-2">
                  <p className="font-bold text-[#282C3F]">
                    {currentUser?.fullName || 'Karthik Subramanian'}
                  </p>
                  <p className="text-[#686B78] truncate">{currentUser?.email}</p>
                </div>
                <div className="mt-1 space-y-1">
                  <Link
                    to="/dashboard/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]"
                  >
                    <UserCircle className="h-4 w-4" />
                    My Profile
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]"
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
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-semibold text-[#E23744] hover:bg-rose-50 cursor-pointer"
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
