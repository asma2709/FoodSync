import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from 'lucide-react'
import { Logo } from '../common/Logo'

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Food Discovery', href: '#discovery' },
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
    title: 'Company',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Request a Demo', to: '/request-demo' },
      { label: 'Partner With Us', to: '/request-demo' },
      { label: 'Sign In', to: '/login' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Logo dark />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              AI-powered multi-sector food intelligence and management—connecting smart discovery,
              dietary compliance, group planning, and zero-waste demand forecasting.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                HACCP &amp; Allergen Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Multi-Region Cloud
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="text-slate-400 transition-colors hover:text-emerald-400"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-slate-400 transition-colors hover:text-emerald-400"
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
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="text-sm font-semibold text-white">Ready to modernize dining?</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Schedule a tailored walkthrough for your campus, hospital, office, or kitchen network.
              </p>
              <Link
                to="/request-demo"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                Book Sector Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <span>hello@foodsync.io</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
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
