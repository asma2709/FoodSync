import { Star, Clock, Plus, Check } from 'lucide-react'
import { formatINR } from '../../utils/currency'

export function FoodCard({ item, onAddToCart, onSelect, isAdded = false }) {
  return (
    <article
      onClick={() => onSelect && onSelect(item)}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FC8019]/40 hover:shadow-lg ${
        onSelect ? 'cursor-pointer' : ''
      }`}
    >
      <div className="relative h-48 overflow-hidden bg-[#F8F8F8]">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = '/images/hero-meals.jpg'
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Veg / Non-Veg indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2 py-1 text-[11px] font-bold text-[#282C3F] shadow-xs">
          <span
            className={`inline-flex h-3 w-3 items-center justify-center rounded-xs border ${
              item.isVeg ? 'border-[#1BA672]' : 'border-[#E23744]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isVeg ? 'bg-[#1BA672]' : 'bg-[#E23744]'
              }`}
            />
          </span>
          {item.isVeg ? 'Veg' : 'Non-Veg'}
        </div>

        {/* Availability badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-xs ${
              item.available
                ? 'bg-[#1BA672] text-white'
                : 'bg-[#282C3F]/90 text-white'
            }`}
          >
            {item.available ? 'Available' : 'Sold Out'}
          </span>
        </div>

        {/* Rating pill on image bottom-right */}
        <div className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-lg bg-[#1BA672] px-2 py-0.5 text-xs font-bold text-white shadow-sm">
          <Star className="h-3 w-3 fill-white text-white" />
          {item.rating}
        </div>

        {/* Category pill on image bottom-left */}
        <div className="absolute bottom-2.5 left-3 text-xs font-bold uppercase tracking-wider text-white/95">
          {item.category}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold text-[#FC8019]">{item.vendor}</p>

        <h3 className="mt-1 font-display text-base font-bold text-[#282C3F] leading-snug line-clamp-2 group-hover:text-[#FC8019] transition-colors">
          {item.name}
        </h3>

        <div className="mt-2.5 flex items-center gap-2.5 text-xs text-[#686B78]">
          <span className="inline-flex items-center gap-1 font-medium">
            <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
            {item.prepTime}
          </span>
          <span>•</span>
          <span>{item.calories} kcal</span>
          <span>•</span>
          <span className="font-semibold text-[#282C3F]">{item.protein}</span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[#E9E9EB] pt-3.5 mt-4">
          <span className="font-display text-lg font-extrabold text-[#282C3F]">
            {formatINR(item.price)}
          </span>

          <button
            type="button"
            disabled={!item.available}
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart(item)
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all ${
              !item.available
                ? 'cursor-not-allowed bg-[#F8F8F8] text-[#93959F]'
                : isAdded
                  ? 'border border-[#1BA672] bg-[#E8F8F1] text-[#1BA672] cursor-pointer'
                  : 'border border-[#E9E9EB] bg-white text-[#1BA672] shadow-xs hover:border-[#FC8019] hover:bg-[#FC8019] hover:text-white active:scale-[0.97] cursor-pointer'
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
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
