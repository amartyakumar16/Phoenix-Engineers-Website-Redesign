import Reveal from '../ui/Reveal.jsx'

/** Projects page hero — PRD §6.4. */
export default function ProjectsHero() {
  return (
    <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → PROJECTS &amp; GALLERY</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
          Proof, installed.
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
          Selected installations across steel, power and process industry.
        </p>
      </Reveal>
    </header>
  )
}
