import { Star, Clock, Plus, Check } from 'lucide-react'

export function FoodCard({ item, onAddToCart, isAdded = false }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = '/images/hero-meals.jpg'
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Veg / Non-Veg indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-sm">
          <span
            className={`inline-flex h-3 w-3 items-center justify-center rounded-xs border ${
              item.isVeg ? 'border-emerald-600' : 'border-rose-600'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
            />
          </span>
          {item.isVeg ? 'Veg' : 'Non-Veg'}
        </div>

        {/* Availability badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs ${
              item.available
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-800/90 text-slate-200'
            }`}
          >
            {item.available ? 'Available' : 'Sold Out'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium text-emerald-700">{item.vendor}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {item.rating}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 leading-snug line-clamp-2">
          {item.name}
        </h3>

        <div className="mt-2.5 flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {item.prepTime}
          </span>
          <span>•</span>
          <span>{item.calories} kcal</span>
          <span>•</span>
          <span className="font-medium text-slate-700">{item.protein} protein</span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4">
          <span className="font-display text-lg font-extrabold text-slate-900">
            ${item.price.toFixed(2)}
          </span>

          <button
            type="button"
            disabled={!item.available}
            onClick={() => onAddToCart(item)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              !item.available
                ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                : isAdded
                  ? 'bg-emerald-100 text-emerald-800 cursor-pointer'
                  : 'bg-emerald-700 text-white hover:bg-emerald-800 active:scale-[0.97] cursor-pointer shadow-xs'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
