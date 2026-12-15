import { useState } from 'react'
import { Menu, X, ArrowRight, MapPin } from 'lucide-react'
import { Logo } from '../common/Logo'
import { Button } from '../common/Button'

const NAV_LINKS = [
  { label: 'Explore Food', href: '#discovery' },
  { label: 'AI Assistant', href: '#ai-assistant' },
  { label: 'Group Planner', href: '#group-planner' },
  { label: 'Vendor AI', href: '#vendor-intelligence' },
  { label: 'Sectors', href: '#sectors' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E9EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Logo />
          <div className="hidden xl:flex items-center gap-1.5 rounded-full border border-[#E9E9EB] bg-[#F8F8F8] px-3 py-1.5 text-xs font-medium text-[#282C3F]">
            <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
            <span>Multi-Sector Dining Hubs</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#282C3F] transition-colors hover:text-[#FC8019]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm" to="/login">
            Sign In
          </Button>
          <Button variant="primary" size="sm" to="/register">
            Order / Get Started
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E9E9EB] p-2 text-[#282C3F] hover:bg-[#F8F8F8] lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E9E9EB] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E9E9EB] pt-4">
            <Button variant="secondary" size="md" to="/login" onClick={() => setMobileOpen(false)}>
              Sign In
            </Button>
            <Button variant="primary" size="md" to="/register" onClick={() => setMobileOpen(false)}>
              Order / Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
