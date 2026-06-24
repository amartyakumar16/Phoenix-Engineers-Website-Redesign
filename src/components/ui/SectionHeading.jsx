import Reveal from './Reveal.jsx'

/** Eyebrow + heading + optional lede — the recurring section header pattern from the prototype. */
export default function SectionHeading({ eyebrow, title, lede, dark = false, className = '' }) {
  return (
    <Reveal className={className}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">{eyebrow}</p>
      )}
      <h2
        className={`mt-3 max-w-2xl font-display text-3xl font-bold leading-[1.1] tracking-tightest md:text-[38px] ${
          dark ? 'text-cream' : 'text-[#2A2620]'
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-5 max-w-xl text-[15.5px] leading-relaxed ${dark ? 'text-tan/80' : 'text-warmgrey'}`}>
          {lede}
        </p>
      )}
    </Reveal>
  )
}
