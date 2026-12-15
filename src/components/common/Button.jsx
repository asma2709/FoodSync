import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-[#FC8019] text-white hover:bg-[#E56E0C] shadow-sm shadow-orange-500/20 active:scale-[0.98]',
  secondary:
    'bg-white text-[#282C3F] border border-[#E9E9EB] hover:border-[#FC8019]/50 hover:bg-[#FFF3E8]/50 shadow-xs active:scale-[0.98]',
  amber:
    'bg-[#282C3F] text-white hover:bg-[#1C1F2B] shadow-sm active:scale-[0.98]',
  ghost:
    'text-[#282C3F] hover:text-[#FC8019] hover:bg-[#FFF3E8]/70',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs font-semibold rounded-xl',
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
  const classes = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FC8019]/40 disabled:opacity-60 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`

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
