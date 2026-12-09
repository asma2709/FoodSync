const TONES = {
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  dark: 'bg-slate-900 text-white border-slate-800',
}

export function Badge({ children, tone = 'emerald', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
