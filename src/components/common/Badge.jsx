const TONES = {
  emerald: 'bg-[#E8F8F1] text-[#1BA672] border-[#1BA672]/25',
  orange: 'bg-[#FFF3E8] text-[#FC8019] border-[#FC8019]/25',
  amber: 'bg-[#FFF3E8] text-[#E56E0C] border-[#FC8019]/25',
  slate: 'bg-[#F8F8F8] text-[#686B78] border-[#E9E9EB]',
  dark: 'bg-[#282C3F] text-white border-[#282C3F]',
}

export function Badge({ children, tone = 'orange', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${
        TONES[tone] || TONES.orange
      } ${className}`}
    >
      {children}
    </span>
  )
}
