import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import ProductCard from '../components/ui/ProductCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CTABand from '../components/ui/CTABand.jsx'
import { productBySlug, familyById, productsByFamily } from '../data/products.js'

/** Data-driven product detail template — one view, 18 systems — PRD §6.3. */
export default function ProductDetail() {
  const { slug } = useParams()
  const product = productBySlug(slug)
  useEffect(() => {
    if (product) document.title = `${product.name} — Phoenix Engineers`
  }, [product])

  if (!product) return <Navigate to="/products" replace />
  const family = familyById(product.family)
  const related = productsByFamily(product.family).filter((p) => p.slug !== product.slug)

  return (
    <>
      <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
        <Reveal className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">
            <Link to="/products" className="hover:text-ember">PRODUCTS</Link> → {family.name.toUpperCase()}
          </p>
          <div className="mt-6 flex items-start gap-5">
            <img src={family.icon} alt="" className="hidden h-16 w-16 rounded-xl object-cover sm:block" />
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] text-warmgrey">{product.code}</span>
              <h1 className="mt-1 font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[48px]">
                {product.name}
              </h1>
              <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">{product.summary}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button as="link" to="/contact">Get a quote for this system</Button>
            <Button as="link" to="/contact" variant="secondary">Ask an engineer</Button>
          </div>
        </Reveal>
      </header>

      <section className="bg-cream px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="rounded-2xl border border-tan bg-white p-8">
              <h2 className="font-display text-xl font-bold text-graphite">About this system</h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-warmgrey">{family.blurb}</p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-warmgrey">
                Like every Phoenix system, {product.name.toLowerCase()} packages are hydraulically
                calculated and specified to NBC, TAC, NFPA and FM requirements, supplied from proven
                OEMs, installed and commissioned by our in-house team, and kept live under AMC —
                inspection, testing and 24/7 breakdown response from one accountable partner.
              </p>
              <ul className="mt-6 space-y-3 text-[15px] text-warmgrey">
                {['Site survey & hazard-class assessment', 'Code-referenced design, drawings & BOQ', 'OEM supply, inspected before dispatch', 'Installation, testing & documented handover', 'AMC with scheduled inspection & refills'].map((li) => (
                  <li key={li} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ember/10 text-xs font-bold text-ember">✓</span>
                    {li}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div>
            <Reveal delay={100}>
              <div className="rounded-2xl bg-graphite p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">Family</p>
                <p className="mt-2 font-display text-xl font-bold text-cream">{family.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-tan/80">{family.blurb}</p>
                <Link to={`/products#${family.id}`} className="mt-5 inline-block font-semibold text-ember hover:text-[#FF6A50]">
                  All {family.name} →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-16 max-w-6xl">
            <h2 className="font-display text-2xl font-bold tracking-tightest text-graphite">
              Also in {family.name}
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
      <CTABand />
    </>
  )
}
