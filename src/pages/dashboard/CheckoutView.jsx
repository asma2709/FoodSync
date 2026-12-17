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
import { formatINR } from '../../utils/currency'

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
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E9E9EB] bg-white p-8 text-center shadow-sm space-y-5">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F8F1] text-[#1BA672]">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">
            Order Submitted to Kitchen
          </h1>
          <p className="mt-1.5 text-sm text-[#686B78]">
            Your order has been persisted in MongoDB Atlas with backend-verified pricing. Payment
            status is marked <span className="font-semibold text-[#282C3F]">Pending Integration</span>.
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          {placedOrders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#1BA672]/25 bg-[#E8F8F1]/60 px-4 py-3 text-xs"
            >
              <div>
                <span className="font-display font-bold text-[#1BA672]">{ord.orderNumber}</span>
                <span className="ml-2 text-[#686B78]">• {ord.vendor}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#FFF3E8] px-2.5 py-0.5 font-bold text-[#FC8019]">
                  {ord.status}
                </span>
                <span className="font-display text-sm font-extrabold text-[#282C3F]">
                  {formatINR(ord.total)}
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
      <div>
        <Link
          to="/dashboard/explore"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Explore Food
        </Link>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#282C3F]">Checkout</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-10 text-center space-y-4">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3E8] text-[#FC8019]">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-[#282C3F]">Your cart is empty</p>
            <p className="mt-1 text-xs text-[#686B78]">
              Add meals from Explore Food before proceeding to checkout.
            </p>
          </div>
          <Button variant="primary" size="md" to="/dashboard/explore">
            Explore Food
          </Button>
        </div>
      ) : (
        <form onSubmit={handleConfirmOrder} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <section className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-xs space-y-4">
              <h2 className="font-display text-base font-bold text-[#282C3F]">
                Delivery Details
              </h2>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#282C3F]">
                  <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                  Organization Branch / Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E9E9EB] bg-white px-3.5 py-2.5 text-sm font-medium text-[#282C3F] focus:border-[#FC8019] focus:outline-none"
                >
                  {activeLocations.map((loc) => (
                    <option key={loc.id} value={loc.name}>
                      {loc.name} — {loc.address}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#282C3F]">
                  Delivery / Dietary Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="e.g. Drop off at reception desk, no plastic cutlery..."
                  className="mt-1.5 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2 text-sm focus:border-[#FC8019] focus:outline-none"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-xs space-y-3">
              <h2 className="font-display text-base font-bold text-[#282C3F]">
                Order Items ({cartItems.reduce((s, i) => s + i.qty, 0)})
              </h2>
              <div className="divide-y divide-[#E9E9EB]">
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
                        <p className="truncate font-bold text-[#282C3F]">{item.name}</p>
                        <p className="text-[#686B78]">
                          {item.vendor} • {formatINR(item.price)} each
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-[#E9E9EB] bg-[#F8F8F8] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          className="font-bold text-[#282C3F] hover:text-[#FC8019] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          className="font-bold text-[#282C3F] hover:text-[#FC8019] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="font-semibold text-[#E23744] hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E9E9EB] bg-white p-6 shadow-xs space-y-4 sticky top-24">
              <h2 className="font-display text-lg font-bold text-[#282C3F]">Bill Details</h2>

              <div className="space-y-2 border-b border-[#E9E9EB] pb-4 text-sm">
                <div className="flex justify-between text-[#686B78]">
                  <span>Item Total</span>
                  <span className="font-semibold text-[#282C3F]">
                    {formatINR(estimatedSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#686B78]">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-[#1BA672]">FREE</span>
                </div>
                <div className="flex justify-between text-xs text-[#686B78]">
                  <span>Price Verification</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1BA672]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified by Backend
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-base font-extrabold text-[#282C3F]">
                <span>To Pay</span>
                <span className="font-display text-xl">{formatINR(estimatedSubtotal)}</span>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-[#FC8019]/25 bg-[#FFF3E8] p-3 text-xs text-[#282C3F]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FC8019]" />
                <span>
                  Payment gateway integration is scheduled for the next phase. Orders are saved with
                  status <strong>Pending</strong>.
                </span>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-[#E23744]/25 bg-rose-50/80 p-3 text-xs text-[#E23744]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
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
