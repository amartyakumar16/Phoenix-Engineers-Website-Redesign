import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'

/** Detail row per service discipline — alternating media/text layout — PRD §6.2 / §7. */
export default function ServiceDetailCard({ service, index = 0 }) {
  const reversed = index % 2 === 1
  return (
    <Reveal delay={Math.min(index, 4) * 60}>
      <article
        id={service.id}
        className={`group flex flex-col gap-8 py-14 first:pt-0 last:pb-0 md:flex-row md:items-center md:gap-14 ${
          reversed ? 'md:flex-row-reverse' : ''
        } ${index !== 0 ? 'border-t border-tan' : ''}`}
      >
        <div className="relative md:w-1/2">
          <div className="overflow-hidden rounded-2xl border border-tan shadow-[0_30px_60px_-40px_rgba(23,21,15,0.4)]">
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              className="h-[240px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:h-[320px]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-4 -top-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-ember to-[#C93518] font-display text-lg font-bold text-white shadow-[0_12px_28px_-10px_rgba(232,68,42,0.6)] transition-transform duration-300 group-hover:scale-110"
          >
            {service.n}
          </span>
        </div>

        <div className="md:w-1/2">
          <h3 className="font-display text-2xl font-bold leading-tight text-graphite md:text-[28px]">{service.name}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-warmgrey">{service.desc}</p>
          <Link
            to="/contact"
            className="group/link mt-6 inline-flex items-center gap-1.5 font-semibold text-ember transition-colors hover:text-[#C93518]"
          >
            {service.cta}
            <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </article>
    </Reveal>
  )
}
