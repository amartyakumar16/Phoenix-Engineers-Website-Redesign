import Reveal from '../ui/Reveal.jsx'
import { productFamilies, productsByFamily } from '../../data/products.js'

/** Category index tiles — icon + label + count — PRD §7. */
export default function CategoryIndex({ active, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
      {productFamilies.map((f, i) => {
        const isActive = active === f.id
        return (
          <Reveal key={f.id} delay={i * 50}>
            <button
              type="button"
              onClick={() => onSelect(isActive ? null : f.id)}
              aria-pressed={isActive}
              className={`flex h-full w-full flex-col items-start rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember ${
                isActive ? 'border-ember bg-white shadow-[0_16px_32px_-20px_rgba(232,68,42,0.5)]' : 'border-tan bg-white hover:border-ember'
              }`}
            >
              <img src={f.icon} alt="" className="h-11 w-11 rounded-lg object-cover" loading="lazy" />
              <span className="mt-3.5 font-display text-[15px] font-bold leading-tight text-graphite">{f.name}</span>
              <span className="mt-1.5 text-xs font-semibold text-warmgrey">
                {productsByFamily(f.id).length} systems
              </span>
            </button>
          </Reveal>
        )
      })}
    </div>
  )
}
