import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm shadow-emerald-900/15 active:scale-[0.98]',
  secondary:
    'bg-white text-slate-900 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 shadow-xs active:scale-[0.98]',
  amber:
    'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm shadow-amber-900/10 active:scale-[0.98]',
  ghost:
    'text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/70',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs font-semibold rounded-lg',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl',
  lg: 'px-6 py-3.5 text-sm sm:text-base font-semibold rounded-xl',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
