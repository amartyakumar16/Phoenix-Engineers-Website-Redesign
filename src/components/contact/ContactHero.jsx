import Reveal from '../ui/Reveal.jsx'

/** Contact page hero — PRD §6.6. */
export default function ContactHero() {
  return (
    <header className="border-b border-tan bg-[#F7F4EC] px-6 py-16 md:px-12 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → CONTACT</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
          Tell us what you're protecting.
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
          A Phoenix engineer replies within one working day — usually with the questions that
          matter, not a brochure.
        </p>
      </Reveal>
    </header>
  )
}
