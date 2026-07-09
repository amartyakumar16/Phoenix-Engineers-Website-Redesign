import { Link } from 'react-router-dom'

/** Product tile — data-driven, links to the detail template — PRD §6.3/§7. */
export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col rounded-xl border border-tan bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ember hover:shadow-[0_20px_40px_-24px_rgba(23,21,15,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
    >
      <span className="text-[11px] font-bold tracking-[0.18em] text-warmgrey">{product.code}</span>
      <h3 className="mt-2 font-display text-[18px] font-semibold text-graphite group-hover:text-ember">
        {product.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-warmgrey">{product.summary}</p>
      <span className="mt-4 text-sm font-semibold text-ember">View system →</span>
    </Link>
  )
}
