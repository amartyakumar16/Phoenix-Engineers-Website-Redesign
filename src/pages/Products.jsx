import { useEffect, useState } from 'react'
import ProductsHero from '../components/products/ProductsHero.jsx'
import CategoryIndex from '../components/products/CategoryIndex.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import CTABand from '../components/ui/CTABand.jsx'

/** Category index + grid — PRD §6.3. */
export default function Products() {
  const [family, setFamily] = useState(null)
  useEffect(() => { document.title = 'Products — Phoenix Engineers' }, [])
  return (
    <>
      <ProductsHero />
      <section className="bg-cream px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl">
          <CategoryIndex active={family} onSelect={setFamily} />
          <div className="mt-16">
            <ProductGrid activeFamily={family} />
          </div>
        </div>
      </section>
      <CTABand />
    </>
  )
}
