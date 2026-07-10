import Reveal from '../ui/Reveal.jsx'

/** Products page hero — PRD §6.3. */
export default function ProductsHero() {
  return (
    <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → PRODUCTS</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
          18 systems. Five families. <span className="text-ember">Zero gaps.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
          Every system below is designed, supplied, installed and maintained by the same Phoenix
          team — pick a family to jump straight to it.
        </p>
      </Reveal>
    </header>
  )
}
