import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react'
import { Logo } from '../common/Logo'
import { Badge } from '../common/Badge'

const HIGHLIGHTS = [
  'Unified multi-sector food discovery & allergen guardrails',
  'Automated group meal planning & stipend controls',
  'Predictive vendor demand curves that cut prep waste',
]

export function AuthLayout({
  title,
  subtitle,
  badgeText = 'FoodSync Platform',
  children,
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAFAF9]">
      {/* Left Branded Split Panel */}
      <aside className="relative hidden lg:flex lg:col-span-5 xl:col-span-5 flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white">
        <img
          src="/images/hero-meals.jpg"
          alt="Fresh multi-sector culinary bowls"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-950/95 via-slate-950/90 to-emerald-900/85"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Logo dark />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>

        <div className="relative z-10 my-auto py-10">
          <Badge
            tone="emerald"
            className="mb-5 border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Food Intelligence
          </Badge>

          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white">
            Intelligent food operations across every sector.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Built for Education, Healthcare, Corporate, Retail, and Industrial culinary ecosystems.
          </p>

          <ul className="mt-8 space-y-3.5">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} FoodSync Inc.</span>
          <Link
            to="/organization/setup"
            className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            Organization Setup →
          </Link>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile top bar */}
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          <div className="mb-7">
            <Badge tone="emerald" className="mb-3">
              {badgeText}
            </Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p>
            )}
          </div>

          {children}
        </div>
      </main>
    </div>
  )
}
