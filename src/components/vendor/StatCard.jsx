export function StatCard({ title, value, subtitle, icon: Icon, tone = 'orange' }) {
  const toneClasses = {
    orange: 'bg-[#FFF3E8] text-[#FC8019]',
    emerald: 'bg-[#E8F8F1] text-[#1BA672]',
    amber: 'bg-[#FFF3E8] text-[#E56E0C]',
    slate: 'bg-[#F8F8F8] text-[#282C3F]',
    teal: 'bg-[#E8F8F1] text-[#1BA672]',
  }

  return (
    <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-xs transition-all hover:border-[#FC8019]/40 hover:shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-[#686B78]">
          {title}
        </span>
        {Icon && (
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              toneClasses[tone] || toneClasses.orange
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#282C3F]">
        {value}
      </p>
      {subtitle && <p className="mt-1 text-xs text-[#686B78]">{subtitle}</p>}
    </div>
  )
}
