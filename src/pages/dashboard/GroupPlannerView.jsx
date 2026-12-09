import { useState } from 'react'
import { Users, PlusCircle, KeyRound, MapPin, Clock, Sparkles, Info } from 'lucide-react'
import { GROUP_SESSION_SAMPLE } from '../../data/customerDashboardData'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'

export function GroupPlannerView() {
  const [sessionTitle, setSessionTitle] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [activeCode, setActiveCode] = useState(GROUP_SESSION_SAMPLE.code)
  const [activeTitle, setActiveTitle] = useState(GROUP_SESSION_SAMPLE.title)
  const [statusMessage, setStatusMessage] = useState('')

  function handleCreateSession(e) {
    e.preventDefault()
    if (!sessionTitle.trim()) return
    const generatedCode = `SYNC-${Math.floor(100 + Math.random() * 899)}`
    setActiveTitle(sessionTitle.trim())
    setActiveCode(generatedCode)
    setSessionTitle('')
    setStatusMessage(`Preview session "${sessionTitle.trim()}" created with code ${generatedCode}.`)
  }

  function handleJoinSession(e) {
    e.preventDefault()
    if (!joinCode.trim()) return
    setActiveCode(joinCode.trim().toUpperCase())
    setStatusMessage(`Joined sample group session ${joinCode.trim().toUpperCase()}.`)
    setJoinCode('')
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Group Food Planner
          </h1>
          <Badge tone="emerald">Sample Preview</Badge>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Coordinate team lunches, align budgets, and consolidate multi-vendor deliveries.
        </p>
      </div>

      {/* Create & Join Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <form
          onSubmit={handleCreateSession}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2 text-emerald-700">
            <PlusCircle className="h-4 w-4" />
            <h2 className="font-display text-sm font-bold text-slate-900">
              Create Group Session
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Start a shared meal session and invite colleagues with a code.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              placeholder="e.g. Friday Design Team Lunch"
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
            />
            <Button type="submit" variant="primary" size="sm">
              Create
            </Button>
          </div>
        </form>

        <form
          onSubmit={handleJoinSession}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2 text-amber-600">
            <KeyRound className="h-4 w-4" />
            <h2 className="font-display text-sm font-bold text-slate-900">
              Join via Session Code
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Enter a 6-8 character code shared by your organizer.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="e.g. SYNC-482"
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs uppercase text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
            />
            <Button type="submit" variant="secondary" size="sm">
              Join
            </Button>
          </div>
        </form>
      </div>

      {statusMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          <Info className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{statusMessage} (Frontend preview state)</span>
        </div>
      )}

      {/* Active Group Session Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="xl:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-100 bg-emerald-900 px-6 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                  Active Session • {activeCode}
                </p>
                <h3 className="font-display text-lg font-bold">{activeTitle}</h3>
              </div>
              <Badge tone="amber" className="bg-amber-400 text-slate-950 border-amber-300">
                <Users className="h-3 w-3" />
                {GROUP_SESSION_SAMPLE.participants.length} Participants
              </Badge>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-emerald-100">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-emerald-300" />
                {GROUP_SESSION_SAMPLE.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-emerald-300" />
                {GROUP_SESSION_SAMPLE.deliveryWindow}
              </span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-6 py-2">
            {GROUP_SESSION_SAMPLE.participants.map((p) => (
              <div
                key={p.name}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.pick}</p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                    {p.preference}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    Cap {p.budget}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-700" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Sample Group Recommendations
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Illustrative vendor consolidation options matching all participant budgets.
          </p>

          <div className="space-y-3">
            {GROUP_SESSION_SAMPLE.recommendations.map((rec) => (
              <div
                key={rec.vendor}
                className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">{rec.vendor}</p>
                  <span className="text-xs font-bold text-emerald-700">{rec.avgPrice}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{rec.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
