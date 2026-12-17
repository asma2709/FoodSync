import { useState } from 'react'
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
import { FoodDetailModal } from '../../components/dashboard/FoodDetailModal'
import { Badge } from '../../components/common/Badge'
import { formatINR } from '../../utils/currency'

export function OverviewView({
  selectedLocation,
  searchQuery,
  onSearchChange,
  onAddToCart,
  addedIds,
  onSelectCategory,
}) {
  const { menuItems, orders, currentUser } = useFoodSync()
  const [selectedFood, setSelectedFood] = useState(null)

  const customerOrders = orders.filter(
    (o) => !currentUser || o.customerEmail === currentUser.email || o.customerName === currentUser.fullName
  )

  const recommendedMeals = menuItems
    .filter((item, idx) => {
      if (!item.recommended && idx > 2) return false
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return item.name.toLowerCase().includes(q) || (item.vendor || '').toLowerCase().includes(q)
    })
    .slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Personalized Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#282C3F] p-6 sm:p-8 text-white shadow-lg">
        <div
          className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-[#FC8019]/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <Badge
              tone="orange"
              className="mb-3 border-[#FC8019]/30 bg-[#FC8019]/20 text-[#FC8019]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Customer Workspace
            </Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              What&apos;s on your mind, {currentUser?.fullName?.split(' ')[0] || 'Karthik'}?
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#D4D5D9]">
              <MapPin className="h-4 w-4 text-[#FC8019] shrink-0" />
              <span>Delivering to {selectedLocation}</span>
            </p>
          </div>

          <div className="w-full max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#686B78]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Quick search Idli, Dosa, Biryani, or kitchens..."
                className="w-full rounded-2xl border border-white/15 bg-white py-3 pr-4 pl-10 text-sm text-[#282C3F] placeholder:text-[#93959F] shadow-md focus:outline-none focus:ring-2 focus:ring-[#FC8019]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#282C3F]">Food Categories</h2>
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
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
              className="rounded-full border border-[#E9E9EB] bg-white px-4 py-2 text-xs font-bold text-[#282C3F] shadow-2xs transition-all hover:border-[#FC8019] hover:bg-[#FFF3E8] hover:text-[#FC8019]"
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
            <h2 className="font-display text-lg font-extrabold text-[#282C3F]">Recommended for You</h2>
            <p className="text-xs text-[#686B78]">
              Fresh dishes from MongoDB Atlas—click any card to view details
            </p>
          </div>
          <Link
            to="/dashboard/explore"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
          >
            Explore more <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recommendedMeals.length === 0 ? (
          <div className="rounded-2xl border border-[#E9E9EB] bg-white p-8 text-center text-sm text-[#686B78]">
            No recommended meals match &ldquo;{searchQuery}&rdquo;. Try clearing your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {recommendedMeals.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
                onSelect={setSelectedFood}
                isAdded={addedIds.includes(item.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Popular Vendors + Today's Special Offers */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="xl:col-span-7 rounded-2xl border border-[#E9E9EB] bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-extrabold text-[#282C3F]">Trending Kitchens</h2>
            <Link
              to="/dashboard/explore"
              className="text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
            >
              Browse kitchens
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {POPULAR_VENDORS.map((vendor) => (
              <div
                key={vendor.id}
                className="flex flex-col justify-between rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] p-4 transition-colors hover:border-[#FC8019]/50 hover:bg-[#FFF3E8]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#282C3F]">
                      {vendor.name}
                    </h3>
                    <span className="rounded-full bg-[#FFF3E8] px-2 py-0.5 text-[10px] font-bold text-[#FC8019]">
                      {vendor.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#686B78]">{vendor.specialty}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#E9E9EB] pt-2.5 text-xs text-[#686B78]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#1BA672]">
                    <Star className="h-3.5 w-3.5 fill-[#1BA672] text-[#1BA672]" />
                    {vendor.rating}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
                    {vendor.eta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 rounded-2xl border border-[#E9E9EB] bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-extrabold text-[#282C3F]">
              Best Offers
            </h2>
            <Link
              to="/dashboard/offers"
              className="text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
            >
              All offers
            </Link>
          </div>

          <div className="space-y-3">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="rounded-xl border border-[#FC8019]/25 bg-[#FFF3E8]/60 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FC8019]">
                    <Tag className="h-3.5 w-3.5" />
                    {offer.code}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#282C3F]">
                    {offer.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#282C3F]">{offer.title}</p>
                <p className="mt-0.5 text-xs text-[#686B78]">{offer.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recently Ordered Items */}
      <section className="rounded-2xl border border-[#E9E9EB] bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#282C3F]">Recently Ordered</h2>
          <Link
            to="/dashboard/orders"
            className="text-xs font-bold text-[#FC8019] hover:text-[#E56E0C]"
          >
            Order history
          </Link>
        </div>

        <div className="divide-y divide-[#E9E9EB]">
          {customerOrders.length === 0 ? (
            <p className="py-4 text-xs text-[#686B78]">
              No orders placed yet. Add items to your cart to place your first order.
            </p>
          ) : (
            customerOrders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
                    <ShoppingBag className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#282C3F]">
                      {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </p>
                    <p className="text-xs text-[#686B78]">
                      {order.vendor} • {order.timeLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="rounded-full bg-[#E8F8F1] px-2.5 py-1 text-[11px] font-bold text-[#1BA672]">
                    {order.status}
                  </span>
                  <span className="font-display text-sm font-extrabold text-[#282C3F]">
                    {formatINR(order.total)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <FoodDetailModal
        item={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  )
}
