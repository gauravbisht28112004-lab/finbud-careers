export default function StepButton({ children, onClick, variant = 'primary', type = 'button' }) {
  const styles =
    variant === 'primary'
      ? 'bg-slate-900 text-white shadow-lg hover:opacity-95'
      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium transition ${styles}`}
    >
      {children}
    </button>
  )
}
