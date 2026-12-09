import { Star } from 'lucide-react'
import { VENDOR_REVIEWS } from '../../data/vendorDashboardData'

export function VendorReviewsView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Customer Reviews</h1>
        <p className="mt-1 text-sm text-slate-600">
          Sample feedback from corporate, campus, and healthcare diners.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {VENDOR_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-xs font-bold text-slate-900">{review.customer}</p>
              <p className="text-[11px] font-medium text-emerald-700">{review.dish}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
