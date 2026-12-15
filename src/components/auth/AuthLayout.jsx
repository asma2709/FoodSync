import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react'
import { Logo } from '../common/Logo'
import { Badge } from '../common/Badge'

const HIGHLIGHTS = [
  'Instant food discovery with live availability & macro filters',
  'Seamless group lunch planning & multi-sector delivery drops',
  'Real-time kitchen order management & zero-waste forecasting',
]

export function AuthLayout({
  title,
  subtitle,
  badgeText = 'FoodSync Platform',
  children,
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8F8F8]">
      {/* Left Branded Split Panel */}
      <aside className="relative hidden lg:flex lg:col-span-5 flex-col justify-between overflow-hidden bg-[#1C1F2B] p-10 text-white">
        <img
          src="/images/hero-meals.jpg"
          alt="Fresh multi-sector culinary bowls"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1C1F2B]/95 via-[#282C3F]/90 to-[#FC8019]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Logo dark />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4D5D9] transition-colors hover:text-[#FC8019]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>

        <div className="relative z-10 my-auto py-10">
          <Badge
            tone="orange"
            className="mb-5 border-[#FC8019]/30 bg-[#FC8019]/15 text-[#FC8019]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Modern Food Commerce
          </Badge>

          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white">
            Great food, synced for every workplace &amp; campus.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D4D5D9]">
            Built for Education, Healthcare, Corporate, Retail, and Industrial culinary ecosystems.
          </p>

          <ul className="mt-8 space-y-3.5">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#E9E9EB]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FC8019]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-[#93959F]">
          <span>© {new Date().getFullYear()} FoodSync Inc.</span>
          <Link
            to="/organization/setup"
            className="font-semibold text-[#FC8019] hover:text-white transition-colors"
          >
            Organization Setup →
          </Link>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center bg-white px-4 py-10 sm:px-8 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686B78] hover:text-[#FC8019]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          <div className="mb-7">
            <Badge tone="orange" className="mb-3">
              {badgeText}
            </Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#282C3F] tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-[#686B78]">{subtitle}</p>
            )}
          </div>

          {children}
        </div>
      </main>
    </div>
  )
}
