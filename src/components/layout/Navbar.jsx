import { useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Logo } from '../common/Logo'
import { Button } from '../common/Button'

const NAV_LINKS = [
  { label: 'Discovery', href: '#discovery' },
  { label: 'AI Assistant', href: '#ai-assistant' },
  { label: 'Group Planner', href: '#group-planner' },
  { label: 'Vendor AI', href: '#vendor-intelligence' },
  { label: 'Sectors', href: '#sectors' },
  { label: 'How It Works', href: '#how-it-works' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm" to="/login">
            Sign In
          </Button>
          <Button variant="primary" size="sm" to="/request-demo">
            Request Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Button variant="secondary" size="md" to="/login" onClick={() => setMobileOpen(false)}>
              Sign In
            </Button>
            <Button variant="primary" size="md" to="/request-demo" onClick={() => setMobileOpen(false)}>
              Request Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
