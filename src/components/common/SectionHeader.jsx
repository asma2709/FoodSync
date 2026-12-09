import { Badge } from './Badge'

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'emerald',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <Badge tone={tone} className="mb-4">
          {eyebrow}
        </Badge>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
