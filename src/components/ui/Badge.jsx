export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-tan bg-white px-4 py-2 font-display text-sm font-semibold text-graphite transition-all duration-200 hover:-translate-y-0.5 hover:border-ember/50 hover:shadow-[0_10px_24px_-16px_rgba(23,21,15,0.4)] ${className}`}
    >
      {children}
    </span>
  )
}
