import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-full max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      {toasts.map((t) => {
        const isError = t.type === 'error'
        const isInfo = t.type === 'info'
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-xl transition-all ${
              isError
                ? 'border-[#E23744]/25 bg-white text-[#282C3F]'
                : isInfo
                  ? 'border-[#282C3F]/15 bg-[#282C3F] text-white'
                  : 'border-[#1BA672]/25 bg-white text-[#282C3F]'
            }`}
          >
            {isError ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E23744]" />
            ) : isInfo ? (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FC8019]" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1BA672]" />
            )}
            <p className="flex-1 text-xs font-semibold leading-relaxed">{t.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
