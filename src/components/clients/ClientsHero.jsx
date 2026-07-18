import Reveal from '../ui/Reveal.jsx'

/** Clients page hero — PRD §6.5. */
export default function ClientsHero() {
  return (
    <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → OUR CLIENTS</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
          Renewed year after year.
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
          500+ industrial clients trust Phoenix with the systems that protect their people and
          plants.
        </p>
      </Reveal>
    </header>
  )
}
