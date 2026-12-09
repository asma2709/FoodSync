import { Check, X, ChefHat, PackageCheck, CheckCircle2 } from 'lucide-react'

const NEXT_STATUS = {
  Accepted: { next: 'Preparing', label: 'Start Preparing', icon: ChefHat },
  Preparing: { next: 'Ready', label: 'Mark Ready', icon: PackageCheck },
  Ready: { next: 'Completed', label: 'Complete Order', icon: CheckCircle2 },
}

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-900',
  Accepted: 'bg-sky-100 text-sky-900',
  Preparing: 'bg-indigo-100 text-indigo-900',
  Ready: 'bg-emerald-100 text-emerald-800',
  Completed: 'bg-emerald-50 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
}

export function VendorOrdersView({ mode = 'active', orders, onUpdateOrderStatus }) {
  const isHistory = mode === 'history'

  const visibleOrders = orders.filter((o) =>
    isHistory
      ? ['Completed', 'Rejected'].includes(o.status)
      : ['Pending', 'Accepted', 'Preparing', 'Ready'].includes(o.status)
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          {isHistory ? 'Order History' : 'Incoming & Active Orders'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {isHistory
            ? 'Completed and rejected orders across your kitchen shifts.'
            : 'Accept incoming orders and progress them through Accepted → Preparing → Ready → Completed.'}
        </p>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-slate-900">
            {isHistory ? 'No completed orders yet' : 'All caught up! No active orders'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {isHistory
              ? 'Orders marked Completed or Rejected will appear here.'
              : 'Completed orders are moved automatically to Order History.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleOrders.map((order) => {
            const transition = NEXT_STATUS[order.status]
            const NextIcon = transition?.icon

            return (
              <div
                key={order.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-emerald-200"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-sm font-extrabold text-emerald-800">
                        {order.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          STATUS_BADGE[order.status] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="text-xs text-slate-400">• {order.timeLabel}</span>
                    </div>

                    <p className="text-sm font-bold text-slate-900">
                      {order.customerName}{' '}
                      <span className="text-xs font-medium text-slate-500">
                        • {order.location}
                      </span>
                    </p>

                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                      {order.items.map((line) => (
                        <li key={line.name}>
                          <span className="font-semibold text-slate-800">{line.qty}×</span>{' '}
                          {line.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-start gap-3 sm:items-end">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      ${order.total.toFixed(2)}
                    </span>

                    {!isHistory && order.status === 'Pending' && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateOrderStatus(order.id, 'Rejected')}
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateOrderStatus(order.id, 'Accepted')}
                          className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer shadow-xs"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept Order
                        </button>
                      </div>
                    )}

                    {!isHistory && transition && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, transition.next)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer shadow-xs"
                      >
                        <NextIcon className="h-3.5 w-3.5" />
                        {transition.label}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
