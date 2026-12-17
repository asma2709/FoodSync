import { useState } from 'react'
import { ShoppingBag, Tag, Copy, Check, UserCircle, MapPin, ShieldCheck, RefreshCw } from 'lucide-react'
import { SPECIAL_OFFERS } from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { FoodCard } from '../../components/dashboard/FoodCard'
import { FoodDetailModal } from '../../components/dashboard/FoodDetailModal'
import { Button } from '../../components/common/Button'
import { formatINR } from '../../utils/currency'

const TRACKING_STEPS = ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed']

export function OrdersView({ onOpenCart, cartCount }) {
  const { orders, ordersLoading, ordersError, fetchCustomerOrders } = useFoodSync()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">My Orders</h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Live order history and status tracking from MongoDB Atlas.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={fetchCustomerOrders}>
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
          {cartCount > 0 && (
            <Button variant="primary" size="md" onClick={onOpenCart}>
              View Active Cart ({cartCount})
            </Button>
          )}
        </div>
      </div>

      {ordersError && (
        <div className="rounded-2xl border border-[#E23744]/25 bg-rose-50/80 p-4 text-xs font-medium text-[#E23744]">
          {ordersError}
        </div>
      )}

      {ordersLoading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div key={n} className="h-32 animate-pulse rounded-2xl border border-[#E9E9EB] bg-white" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-[#282C3F]">No orders yet</p>
          <p className="mt-1 text-xs text-[#686B78]">
            Add meals from Explore Food and place an order to see it tracked here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const currentStepIdx = TRACKING_STEPS.indexOf(order.status)
            const isTerminalNegative =
              order.status === 'Rejected' || order.status === 'Cancelled'

            return (
              <div
                key={order.id}
                className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
                      <ShoppingBag className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#FC8019]">
                        {order.orderNumber || order.id}
                      </p>
                      <p className="text-sm font-bold text-[#282C3F]">
                        {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                      </p>
                      <p className="text-xs text-[#686B78]">
                        {order.vendor} • {order.location} • {order.timeLabel}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isTerminalNegative
                          ? 'bg-rose-50 text-[#E23744]'
                          : order.status === 'Completed'
                            ? 'bg-[#E8F8F1] text-[#1BA672]'
                            : 'bg-[#FFF3E8] text-[#FC8019]'
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-display text-base font-extrabold text-[#282C3F]">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </div>

                {!isTerminalNegative && (
                  <div className="grid grid-cols-5 gap-1.5 border-t border-[#E9E9EB] pt-3">
                    {TRACKING_STEPS.map((step, idx) => {
                      const active = currentStepIdx >= idx
                      return (
                        <div key={step} className="text-center">
                          <div
                            className={`h-1.5 rounded-full transition-colors ${
                              active ? 'bg-[#1BA672]' : 'bg-[#E9E9EB]'
                            }`}
                          />
                          <p
                            className={`mt-1.5 text-[10px] font-bold ${
                              active ? 'text-[#1BA672]' : 'text-[#93959F]'
                            }`}
                          >
                            {step}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function FavoritesView({ onAddToCart, addedIds }) {
  const { menuItems } = useFoodSync()
  const [selectedFood, setSelectedFood] = useState(null)
  const favorites = menuItems.slice(0, 3)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">Favorites</h1>
        <p className="mt-1 text-sm text-[#686B78]">
          Your saved go-to meals for quick reordering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {favorites.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
            onSelect={setSelectedFood}
            isAdded={addedIds.includes(item.id)}
          />
        ))}
      </div>

      <FoodDetailModal
        item={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  )
}

export function OffersView() {
  const { showToast } = useFoodSync()
  const [copiedCode, setCopiedCode] = useState('')

  function handleCopy(code) {
    setCopiedCode(code)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {})
    }
    showToast(`Promo code ${code} copied to clipboard`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">
          Today&apos;s Special Offers
        </h1>
        <p className="mt-1 text-sm text-[#686B78]">
          Member perks and campus/corporate meal discounts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SPECIAL_OFFERS.map((offer) => {
          const isCopied = copiedCode === offer.code
          return (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-[#FC8019]/25 bg-gradient-to-br from-[#FFF3E8] via-white to-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FC8019]">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.code}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#282C3F] border border-[#E9E9EB]">
                    {offer.badge}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-[#282C3F]">
                  {offer.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#686B78]">
                  {offer.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(offer.code)}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E9EB] bg-white px-4 py-2 text-xs font-bold text-[#282C3F] transition-colors hover:border-[#FC8019] hover:text-[#FC8019] cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1BA672]" />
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
  const initials = (currentUser?.fullName || 'Karthik Subramanian')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">Profile &amp; Preferences</h1>
        <p className="mt-1 text-sm text-[#686B78]">
          Manage your FoodSync member details, delivery location, and dietary guardrails.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-4 border-b border-[#E9E9EB] pb-5">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FC8019] font-display text-lg font-bold text-white">
            {initials}
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-[#282C3F]">
              {currentUser?.fullName || 'Karthik Subramanian'}
            </h2>
            <p className="text-xs text-[#686B78]">
              {currentUser?.email || 'customer@foodsync.io'} • Customer Member
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#686B78]">
              <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
              Active Delivery Address
            </p>
            <p className="mt-1 font-bold text-[#282C3F]">{selectedLocation}</p>
          </div>

          <div className="rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#686B78]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#1BA672]" />
              Dietary Guardrails
            </p>
            <p className="mt-1 font-bold text-[#282C3F]">Vegetarian • Tiffin &amp; Meals</p>
          </div>

          <div className="rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] p-4 sm:col-span-2">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#686B78]">
              <UserCircle className="h-3.5 w-3.5 text-[#FC8019]" />
              Default Daily Meal Stipend
            </p>
            <p className="mt-1 font-bold text-[#282C3F]">₹150 / workday</p>
          </div>
        </div>
      </div>
    </div>
  )
}
