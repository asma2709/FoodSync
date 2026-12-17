import { useState } from 'react'
import { X, Star, Clock, Flame, Plus, Minus, ShoppingBag, Store } from 'lucide-react'
import { Button } from '../common/Button'
import { formatINR } from '../../utils/currency'

export function FoodDetailModal({ item, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)

  if (!item) return null

  const maxQty = Math.max(1, item.stockQuantity ?? 20)

  function handleAdd() {
    onAddToCart(item, quantity)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#282C3F]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="food-detail-title"
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white shadow-2xl"
      >
        <div className="relative h-60 bg-[#F8F8F8]">
          <img
            src={item.image}
            alt={item.name}
            onError={(e) => {
              e.currentTarget.src = '/images/hero-meals.jpg'
            }}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close food details"
            className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#282C3F] shadow-md hover:bg-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#1BA672] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              <Star className="h-3.5 w-3.5 fill-white text-white" />
              {item.rating}
            </span>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-bold shadow-sm ${
                item.available ? 'bg-white/95 text-[#1BA672]' : 'bg-[#282C3F] text-white'
              }`}
            >
              {item.available ? `${item.stockQuantity ?? 25} available` : 'Sold Out'}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FC8019]">
                <span
                  className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-xs border ${
                    item.isVeg ? 'border-[#1BA672]' : 'border-[#E23744]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.isVeg ? 'bg-[#1BA672]' : 'bg-[#E23744]'
                    }`}
                  />
                </span>
                <span>{item.category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-[#686B78]">
                  <Store className="h-3.5 w-3.5" />
                  {item.vendor}
                </span>
              </div>

              <h2
                id="food-detail-title"
                className="mt-1.5 font-display text-xl font-extrabold text-[#282C3F]"
              >
                {item.name}
              </h2>
            </div>

            <span className="font-display text-xl font-extrabold text-[#282C3F] shrink-0">
              {formatINR(item.price)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#686B78]">
            {item.description ||
              'Chef-crafted fresh meal prepared with balanced macros and clean ingredients.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#F8F8F8] px-4 py-3 text-xs font-semibold text-[#282C3F]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#FC8019]" />
              {item.prepTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#FC8019]" />
              {item.calories} kcal
            </span>
            <span>{item.protein} protein</span>
          </div>

          {item.dietaryTags && item.dietaryTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.dietaryTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[#FFF3E8] px-2.5 py-1 text-xs font-semibold text-[#E56E0C]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-[#E9E9EB] pt-4">
            <div className="inline-flex items-center gap-3 rounded-xl border border-[#E9E9EB] bg-[#F8F8F8] px-3 py-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-[#282C3F] hover:text-[#FC8019] cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-5 text-center text-sm font-bold text-[#282C3F]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                aria-label="Increase quantity"
                className="text-[#282C3F] hover:text-[#FC8019] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              disabled={!item.available}
              onClick={handleAdd}
              className="flex-1"
            >
              <ShoppingBag className="h-4 w-4" />
              {item.available
                ? `Add to Cart • ${formatINR(item.price * quantity)}`
                : 'Currently Sold Out'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
