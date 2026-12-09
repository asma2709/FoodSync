import { Link } from 'react-router-dom'

export function Logo({ className = '', dark = false }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
      aria-label="FoodSync Home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-500 shadow-sm shadow-emerald-900/20 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M12 3C7.5 3 4 6.5 4 11c0 3.2 1.9 6 4.7 7.3L12 15l3.3 3.3C18.1 17 20 14.2 20 11c0-4.5-3.5-8-8-8Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7v4l2.5 2.5"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        Food<span className="text-emerald-600">Sync</span>
      </span>
    </Link>
  )
}
