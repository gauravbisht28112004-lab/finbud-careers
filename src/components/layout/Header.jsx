// NO external imports needed — SVG is fully inline

function FinBudLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id="fbgH" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#7ec8f0" />
          <stop offset="100%" stopColor="#3a7fc1" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="18" r="14" fill="url(#fbgH)" />
      <ellipse cx="50" cy="54" rx="24" ry="20" fill="url(#fbgH)" />
      <ellipse cx="28" cy="72" rx="18" ry="9" fill="url(#fbgH)" transform="rotate(-18 28 72)" />
      <ellipse cx="72" cy="72" rx="18" ry="9" fill="url(#fbgH)" transform="rotate(18 72 72)" />
      <circle cx="50" cy="54" r="5" fill="white" opacity="0.55" />
      <circle cx="44" cy="13" r="4" fill="white" opacity="0.25" />
    </svg>
  )
}

export default function Header() {
  return (
    <header className="flex items-center justify-between py-3 mb-2">
      <div className="flex items-center gap-2.5">
        <FinBudLogo size={36} />
        <div className="leading-none">
          <p className="text-[10px] text-slate-400 mb-0.5 leading-none">Part of Finance Buddha</p>
          <p className="text-sm font-semibold text-slate-900 leading-tight">FinBud Financial</p>
        </div>
      </div>
      <p className="hidden sm:block text-xs text-slate-400 italic">
        "Build your future. Shape our success."
      </p>
    </header>
  )
}