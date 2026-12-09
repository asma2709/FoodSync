import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react'
import { Button } from '../common/Button'

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClear,
  onPlaceOrder,
  selectedLocation,
}) {
  const [orderResult, setOrderResult] = useState(null)
  const [orderError, setOrderError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  if (!open) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  async function handleCheckout() {
    setOrderError('')
    setSubmitting(true)
    const result = await onPlaceOrder()
    setSubmitting(false)
    if (!result.ok) {
      setOrderError(result.error)
      return
    }
    setOrderResult(result.orders)
  }

  function handleClose() {
    setOrderResult(null)
    setOrderError('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-emerald-700" />
            <h2 className="font-display text-lg font-bold text-slate-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderResult ? (
            <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Order Placed
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Persisted in MongoDB Atlas for{' '}
                  <span className="font-semibold">{selectedLocation}</span>.
                </p>
              </div>
              <div className="w-full space-y-2 text-left">
                {orderResult.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-bold text-emerald-800">{ord.orderNumber}</span>
                    <span className="text-slate-700">{ord.vendor}</span>
                    <span className="font-bold text-slate-900">${ord.total.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/dashboard/orders"
                onClick={handleClose}
                className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                Track in My Orders
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <ShoppingBag className="h-7 w-7" />
              </span>
              <p className="mt-4 font-display text-base font-bold text-slate-900">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Add meals from Overview or Explore Food to place an order.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = '/images/hero-meals.jpg'
                    }}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-[11px] text-slate-500">{item.vendor}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="text-slate-600 hover:text-emerald-700 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold text-slate-900">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="text-slate-600 hover:text-emerald-700 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderResult && (
          <div className="border-t border-slate-200 bg-slate-50/80 px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Delivery Location</span>
              <span className="font-semibold text-slate-800">{selectedLocation}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-600">Estimated Total</span>
              <span className="font-display text-lg font-extrabold text-slate-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {orderError && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{orderError}</span>
              </p>
            )}

            <Button
              variant="primary"
              size="md"
              onClick={() => {
                handleClose()
                navigate('/dashboard/checkout')
              }}
              className="w-full"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Button>

            <div className="flex gap-2.5">
              <Button variant="secondary" size="sm" onClick={onClear} className="flex-1">
                Clear Cart
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCheckout}
                disabled={submitting}
                className="flex-1 border border-emerald-200"
              >
                {submitting ? 'Placing...' : 'Quick Place Order'}
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
