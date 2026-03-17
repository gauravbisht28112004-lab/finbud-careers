import { Briefcase, Building2, MapPin } from 'lucide-react'

export default function PositionCard({ position, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-[28px] p-6 shadow-sm ring-1 transition ${
        active
          ? 'bg-slate-900 text-white ring-slate-900'
          : 'bg-white text-slate-900 ring-slate-200 hover:-translate-y-1 hover:shadow-lg'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{position.title}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            active ? 'bg-white/10 text-white' : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {position.type}
        </span>
      </div>

      <div className={`mt-4 flex flex-wrap gap-3 text-sm ${active ? 'text-slate-200' : 'text-slate-500'}`}>
        <span className="inline-flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          {position.team}
        </span>
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {position.location}
        </span>
        <span className="inline-flex items-center gap-2">
          <Briefcase className="h-4 w-4" />
          {position.type}
        </span>
      </div>

      <p className={`mt-4 text-sm leading-7 ${active ? 'text-slate-200' : 'text-slate-600'}`}>
        {position.summary}
      </p>

      <div className={`mt-6 text-sm font-semibold ${active ? 'text-emerald-300' : 'text-slate-900'}`}>
        {active ? 'Selected role' : 'Click to select'}
      </div>
    </button>
  )
}
