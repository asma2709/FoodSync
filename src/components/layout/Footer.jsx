import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from 'lucide-react'
import { Logo } from '../common/Logo'

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Explore Food', href: '#discovery' },
      { label: 'AI Food Assistant', href: '#ai-assistant' },
      { label: 'Group Food Planner', href: '#group-planner' },
      { label: 'Vendor Demand AI', href: '#vendor-intelligence' },
    ],
  },
  {
    title: 'Sectors',
    links: [
      { label: 'Education & Campuses', href: '#sectors' },
      { label: 'Healthcare & Hospitals', href: '#sectors' },
      { label: 'Corporate Workplaces', href: '#sectors' },
      { label: 'Retail & Industrial', href: '#sectors' },
    ],
  },
  {
    title: 'Portals',
    links: [
      { label: 'Customer Sign In', to: '/login' },
      { label: 'Create Account', to: '/register' },
      { label: 'Organization Setup', to: '/organization/setup' },
      { label: 'Request Demo', to: '/request-demo' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#1C1F2B] text-[#D4D5D9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Logo dark />
            <p className="max-w-sm text-sm leading-relaxed text-[#93959F]">
              Modern multi-sector food commerce and intelligence—unifying curated meals, group
              ordering, and zero-waste kitchen forecasting.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#93959F]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#FC8019]" />
                HACCP &amp; Allergen Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FC8019]" />
                Multi-Region Cloud
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="text-[#93959F] transition-colors hover:text-[#FC8019]"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-[#93959F] transition-colors hover:text-[#FC8019]"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-[#282C3F] p-5">
              <h3 className="text-sm font-bold text-white">Launch FoodSync for your team</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D4D5D9]">
                Onboard your campus, hospital, office, or culinary kitchen in minutes.
              </p>
              <Link
                to="/register"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#E56E0C]"
              >
                Get Started Free
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-3 flex items-center gap-2 text-xs text-[#93959F]">
                <Mail className="h-3.5 w-3.5" />
                <span>hello@foodsync.io</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#93959F] sm:flex-row">
          <p>© {new Date().getFullYear()} FoodSync Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
