import { Link } from 'react-router-dom'
import {
  Search,
  Star,
  Clock,
  Tag,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  MapPin,
} from 'lucide-react'
import {
  FOOD_CATEGORIES,
  POPULAR_VENDORS,
  SPECIAL_OFFERS,
} from '../../data/customerDashboardData'
import { useFoodSync } from '../../context/FoodSyncContext'
import { FoodCard } from '../../components/dashboard/FoodCard'
import { Badge } from '../../components/common/Badge'

export function OverviewView({
  selectedLocation,
  searchQuery,
  onSearchChange,
  onAddToCart,
  addedIds,
  onSelectCategory,
}) {
  const { menuItems, orders, currentUser } = useFoodSync()

  const customerOrders = orders.filter(
    (o) => !currentUser || o.customerEmail === currentUser.email || o.customerName === currentUser.fullName
  )

  const recommendedMeals = menuItems.filter((item) => {
    if (!item.recommended && menuItems.indexOf(item) > 2) return false
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return item.name.toLowerCase().includes(q) || (item.vendor || '').toLowerCase().includes(q)
  }).slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Personalized Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 p-6 sm:p-8 text-white shadow-lg">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <Badge
              tone="emerald"
              className="mb-3 border-emerald-400/30 bg-emerald-500/20 text-emerald-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Customer Workspace
            </Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser?.fullName?.split(' ')[0] || 'Aarav'}!
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-emerald-100">
              <MapPin className="h-4 w-4 text-emerald-300 shrink-0" />
              <span>Ordering for {selectedLocation}</span>
            </p>
          </div>

          {/* Search food quick section */}
          <div className="w-full max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Quick search bowls, salads, vendors..."
                className="w-full rounded-2xl border border-white/15 bg-white/95 py-3 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-500 shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Food Categories</h2>
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all menus <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {FOOD_CATEGORIES.map((category) => (
            <Link
              key={category}
              to="/dashboard/explore"
              onClick={() => onSelectCategory(category)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended Food Cards */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Recommended for You</h2>
            <p className="text-xs text-slate-500">
              Curated around your high-protein &amp; workday lunch preferences
            </p>
          </div>
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Explore more <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recommendedMeals.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No recommended meals match &ldquo;{searchQuery}&rdquo;. Try clearing your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {recommendedMeals.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
                isAdded={addedIds.includes(item.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Popular Vendors + Today's Special Offers */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Popular Vendors */}
        <section className="xl:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Popular Vendors</h2>
            <Link
              to="/dashboard/explore"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Browse vendors
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {POPULAR_VENDORS.map((vendor) => (
              <div
                key={vendor.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      {vendor.name}
                    </h3>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {vendor.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{vendor.specialty}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-200/60 pt-2.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {vendor.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {vendor.eta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Special Offers */}
        <section className="xl:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Today&apos;s Special Offers
            </h2>
            <Link
              to="/dashboard/offers"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              All offers
            </Link>
          </div>

          <div className="space-y-3">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="rounded-xl border border-amber-200/70 bg-gradient-to-r from-amber-50/70 to-white p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.code}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                    {offer.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900">{offer.title}</p>
                <p className="mt-0.5 text-xs text-slate-600">{offer.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recently Ordered Items */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Recently Ordered</h2>
          <Link
            to="/dashboard/orders"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Order history
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {customerOrders.length === 0 ? (
            <p className="py-4 text-xs text-slate-500">
              No orders placed yet. Add items to your cart to place your first order.
            </p>
          ) : (
            customerOrders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ShoppingBag className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </p>
                    <p className="text-xs text-slate-500">
                      {order.vendor} • {order.timeLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    {order.status}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-900">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
