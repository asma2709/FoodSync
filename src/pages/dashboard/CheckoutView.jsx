import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Info,
  ShieldCheck,
} from 'lucide-react'
import { useFoodSync } from '../../context/FoodSyncContext'
import { Button } from '../../components/common/Button'

export function CheckoutView({ selectedLocation, onLocationChange }) {
  const {
    cartItems,
    locations,
    updateCartQty,
    removeFromCart,
    placeCustomerOrder,
  } = useFoodSync()
  const [deliveryNotes, setDeliveryNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [placedOrders, setPlacedOrders] = useState(null)

  const activeLocations = locations.filter((l) => l.active)
  const estimatedSubtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0)

  async function handleConfirmOrder(e) {
    e.preventDefault()
    if (cartItems.length === 0) {
      setError('Your cart is empty. Add at least one item before checking out.')
      return
    }
    setSubmitting(true)
    setError('')
    const result = await placeCustomerOrder({
      location: selectedLocation,
      deliveryNotes,
    })
    setSubmitting(false)

    if (!result.ok) {
      setError(result.error)
      return
    }
    setPlacedOrders(result.orders)
  }

  if (placedOrders) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm space-y-5">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Order Submitted to Kitchen
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Your order has been persisted in MongoDB Atlas with backend-verified pricing. Payment
            status is marked <span className="font-semibold">Pending Integration</span>.
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          {placedOrders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs"
            >
              <div>
                <span className="font-display font-bold text-emerald-800">{ord.orderNumber}</span>
                <span className="ml-2 text-slate-600">• {ord.vendor}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                  {ord.status}
                </span>
                <span className="font-display text-sm font-extrabold text-slate-900">
                  ${ord.total.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button variant="secondary" size="md" to="/dashboard/explore">
            Browse More Food
          </Button>
          <Button variant="primary" size="md" to="/dashboard/orders">
            Track Order Status
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Explore Food
          </Link>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900">Checkout</h1>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-4">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-slate-900">Your cart is empty</p>
            <p className="mt-1 text-xs text-slate-500">
              Add meals from Explore Food before proceeding to checkout.
            </p>
          </div>
          <Button variant="primary" size="md" to="/dashboard/explore">
            Explore Food
          </Button>
        </div>
      ) : (
        <form onSubmit={handleConfirmOrder} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Delivery & Cart Items */}
          <div className="lg:col-span-7 space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Delivery Details
              </h2>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                  Organization Branch / Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  {activeLocations.map((loc) => (
                    <option key={loc.id} value={loc.name}>
                      {loc.name} — {loc.address}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Delivery / Dietary Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="e.g. Drop off at reception desk, no plastic cutlery..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Order Items ({cartItems.reduce((s, i) => s + i.qty, 0)})
              </h2>
              <div className="divide-y divide-slate-100">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = '/images/hero-meals.jpg'
                        }}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-bold text-slate-900">{item.name}</p>
                        <p className="text-slate-500">
                          {item.vendor} • ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          className="font-bold text-slate-600 hover:text-emerald-700 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          className="font-bold text-slate-600 hover:text-emerald-700 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Summary & Confirm */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4 sticky top-24">
              <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>

              <div className="space-y-2 border-b border-slate-100 pb-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    ${estimatedSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Final Price Verification</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Calculated by Backend
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  Payment integration is scheduled for the next phase. Orders are saved with
                  status <strong>Pending</strong>.
                </span>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? 'Placing Order...' : 'Confirm & Place Order'}
              </Button>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
