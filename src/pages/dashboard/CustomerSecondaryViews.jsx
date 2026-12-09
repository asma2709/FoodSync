import { useState } from 'react'
import { ShoppingBag, Tag, Copy, Check, UserCircle, MapPin, ShieldCheck } from 'lucide-react'
import { SPECIAL_OFFERS } from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { FoodCard } from '../../components/dashboard/FoodCard'
import { Button } from '../../components/common/Button'

export function OrdersView({ onOpenCart, cartCount }) {
  const { orders, currentUser } = useFoodSync()
  const customerOrders = orders.filter(
    (o) => !currentUser || o.customerEmail === currentUser.email || o.customerName === currentUser.fullName
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">My Orders</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track live order statuses updated by vendors in real time (localStorage prototype).
          </p>
        </div>
        {cartCount > 0 && (
          <Button variant="primary" size="md" onClick={onOpenCart}>
            View Active Cart ({cartCount})
          </Button>
        )}
      </div>

      {customerOrders.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-slate-900">No orders yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Add meals from Explore Food and place an order to see it tracked here.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 shadow-xs">
          {customerOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-emerald-700">{order.id}</p>
                  <p className="text-sm font-bold text-slate-900">
                    {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                  </p>
                  <p className="text-xs text-slate-500">
                    {order.vendor} • {order.location} • {order.timeLabel}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-end sm:self-center">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    order.status === 'Rejected'
                      ? 'bg-rose-50 text-rose-700'
                      : order.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {order.status}
                </span>
                <span className="font-display text-base font-extrabold text-slate-900">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function FavoritesView({ onAddToCart, addedIds }) {
  const { menuItems } = useFoodSync()
  const favorites = menuItems.slice(0, 3)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Favorites</h1>
        <p className="mt-1 text-sm text-slate-600">
          Your saved go-to meals for quick reordering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {favorites.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
            isAdded={addedIds.includes(item.id)}
          />
        ))}
      </div>
    </div>
  )
}

export function OffersView() {
  const [copiedCode, setCopiedCode] = useState('')

  function handleCopy(code) {
    setCopiedCode(code)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {})
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Today&apos;s Special Offers
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Member perks and campus/corporate meal discounts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SPECIAL_OFFERS.map((offer) => {
          const isCopied = copiedCode === offer.code
          return (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 via-white to-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.code}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                    {offer.badge}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                  {offer.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {offer.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(offer.code)}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:text-emerald-800 cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    Copied {offer.code}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ProfileView({ selectedLocation }) {
  const { currentUser } = useFoodSync()
  const initials = (currentUser?.fullName || 'Aarav Sharma')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Profile</h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your FoodSync member preferences and dietary guardrails.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 font-display text-lg font-bold text-white">
            {initials}
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {currentUser?.fullName || 'Aarav Sharma'}
            </h2>
            <p className="text-xs text-slate-500">
              {currentUser?.email || 'customer@foodsync.io'} • Customer Member
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-emerald-700" />
              Active Location
            </p>
            <p className="mt-1 font-semibold text-slate-900">{selectedLocation}</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              Dietary Profile
            </p>
            <p className="mt-1 font-semibold text-slate-900">High-Protein • Nut-Free</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:col-span-2">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <UserCircle className="h-3.5 w-3.5 text-emerald-700" />
              Default Daily Meal Stipend
            </p>
            <p className="mt-1 font-semibold text-slate-900">$15.00 / workday</p>
          </div>
        </div>
      </div>
    </div>
  )
}
