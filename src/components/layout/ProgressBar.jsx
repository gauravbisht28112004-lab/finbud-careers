export default function ProgressBar({ step, totalSteps }) {
  const progress = (step / totalSteps) * 100

  return (
    <div className="min-w-[220px] rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-300">Application flow</span>
        <span className="font-semibold text-white">Step {step} of {totalSteps}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-white transition-all" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
