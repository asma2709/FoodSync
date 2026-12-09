import { Utensils, Clock, Users } from 'lucide-react'

export function OrgFoodServicesView({ services, onToggleService }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Food Services</h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure active meal programs, service windows, and subsidy policies across branches.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Utensils className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      {service.name}
                    </h2>
                    <p className="text-xs font-semibold text-emerald-700">{service.subsidy}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleService(service.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    service.active
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {service.active ? 'Active' : 'Paused'}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {service.window}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  {service.participants} enrolled
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
