import Reveal from '../ui/Reveal.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import { productFamilies, productsByFamily } from '../../data/products.js'

/** Family-by-family product grid — PRD §6.3. */
export default function ProductGrid({ activeFamily }) {
  const families = activeFamily ? productFamilies.filter((f) => f.id === activeFamily) : productFamilies
  return (
    <div className="space-y-16">
      {families.map((f) => (
        <div key={f.id} id={f.id} className="scroll-mt-28">
          <Reveal>
            <div className="flex items-center gap-4">
              <img src={f.icon} alt="" className="h-10 w-10 rounded-lg object-cover" loading="lazy" />
              <h2 className="font-display text-2xl font-bold tracking-tightest text-graphite">{f.name}</h2>
            </div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-warmgrey">{f.blurb}</p>
          </Reveal>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productsByFamily(f.id).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
