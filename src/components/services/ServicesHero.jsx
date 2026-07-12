import Reveal from '../ui/Reveal.jsx'

/** Services page hero — PRD §6.2. */
export default function ServicesHero() {
  return (
    <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → SERVICES</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
          Seven disciplines. One accountable path.
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
          Nothing falls between a consultant, a vendor and an installer — because at Phoenix they
          are the same team.
        </p>
      </Reveal>
    </header>
  )
}
