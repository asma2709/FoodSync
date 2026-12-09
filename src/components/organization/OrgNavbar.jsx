import { Link } from 'react-router-dom'
import { Menu, Building2, ExternalLink } from 'lucide-react'

export function OrgNavbar({ onOpenMobileMenu, orgName, sector }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Building2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                {orgName}
              </p>
              <p className="text-[11px] font-medium text-emerald-700">
                {sector} • Enterprise Console
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
          >
            Customer Portal
            <ExternalLink className="h-3 w-3" />
          </Link>
          <Link
            to="/vendor/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
          >
            Vendor Portal
            <ExternalLink className="h-3 w-3" />
          </Link>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pr-3 pl-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-700 font-display text-xs font-bold text-white">
              OA
            </span>
            <span className="hidden md:block text-xs font-semibold text-slate-800">
              Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
