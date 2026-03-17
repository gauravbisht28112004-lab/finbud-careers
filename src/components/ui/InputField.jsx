export default function InputField({ label, value, onChange, placeholder, textarea = false }) {
  const className =
    'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10'

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      {textarea ? (
        <textarea
          rows={4}
          className={`${className} resize-none`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      ) : (
        <input className={className} value={value} onChange={onChange} placeholder={placeholder} />
      )}
    </label>
  )
}
