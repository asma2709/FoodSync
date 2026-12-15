import { Calendar, MapPin, Users, Check, Clock, Wallet } from 'lucide-react'
import { GROUP_PLANNER_SAMPLE } from '../../data/mockData'
import { SectionHeader } from '../common/SectionHeader'
import { Badge } from '../common/Badge'

export function GroupPlannerSection() {
  const { groupName, deliveryWindow, location, budgetPerPerson, members, summary } =
    GROUP_PLANNER_SAMPLE

  return (
    <section id="group-planner" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white shadow-xl shadow-slate-900/5">
              <div className="border-b border-white/10 bg-[#282C3F] px-6 py-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FC8019]">
                      Shared Group Order Preview
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-white">{groupName}</h3>
                  </div>
                  <Badge tone="orange" className="border-none bg-[#FC8019] text-white">
                    {summary.confirmed}/{summary.totalHeadcount} Confirmed
                  </Badge>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#D4D5D9]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#FC8019]" />
                    {deliveryWindow}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                    {location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 text-[#FC8019]" />
                    Cap: {budgetPerPerson}/person
                  </span>
                </div>
              </div>

              <div className="divide-y divide-[#E9E9EB] px-6 py-2">
                {members.map((member) => {
                  const isConfirmed = member.status === 'Confirmed'
                  return (
                    <div
                      key={member.name}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3E8] font-display text-xs font-bold text-[#FC8019]">
                          {member.initials}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-[#282C3F]">{member.name}</p>
                            <span className="text-xs text-[#686B78]">• {member.role}</span>
                          </div>
                          <p className="text-xs text-[#686B78]">{member.choice}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 self-end sm:self-center">
                        <span className="rounded-lg bg-[#F8F8F8] px-2.5 py-1 text-xs font-semibold text-[#282C3F]">
                          {member.tag}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            isConfirmed
                              ? 'bg-[#E8F8F1] text-[#1BA672]'
                              : 'bg-[#FFF3E8] text-[#FC8019]'
                          }`}
                        >
                          {isConfirmed ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {member.status}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="grid grid-cols-3 border-t border-[#E9E9EB] bg-[#F8F8F8] px-6 py-4 text-center">
                <div>
                  <p className="text-[11px] font-semibold text-[#686B78]">Avg. Order</p>
                  <p className="font-display text-base font-extrabold text-[#282C3F]">
                    {summary.avgCost}
                  </p>
                </div>
                <div className="border-x border-[#E9E9EB]">
                  <p className="text-[11px] font-semibold text-[#686B78]">Consolidated Drop</p>
                  <p className="font-display text-base font-extrabold text-[#282C3F]">
                    {summary.consolidatedVendors} Vendors
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#686B78]">Headcount</p>
                  <p className="font-display text-base font-extrabold text-[#FC8019]">
                    {summary.totalHeadcount} People
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="Group Food Planner"
              title="One shared cart. Zero spreadsheet chaos."
              description="Whether coordinating an 18-person product lunch, a hospital ward shift, or a visiting university team, FoodSync collects individual dietary choices under one budget cap and single delivery window."
            />

            <ul className="mt-8 space-y-4">
              {[
                {
                  title: 'Automatic stipend & budget enforcement',
                  desc: 'Set per-person limits with instant visibility before checkout.',
                },
                {
                  title: 'Dietary & allergen guardrails built in',
                  desc: 'Each participant sees only compliant dishes matching their profile.',
                },
                {
                  title: 'Multi-vendor consolidated drop-off',
                  desc: 'Combine salads, hot bowls, and beverages into a single timed wave.',
                },
              ].map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF3E8] text-[#FC8019]">
                    <Users className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#282C3F]">{point.title}</p>
                    <p className="mt-0.5 text-sm text-[#686B78]">{point.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
