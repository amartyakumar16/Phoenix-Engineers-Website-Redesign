import Reveal from '../ui/Reveal.jsx'
import TestimonialCard from '../ui/TestimonialCard.jsx'
import { clients } from '../../data/clients.js'
import { testimonials } from '../../data/testimonials.js'

/** Logo wall + AMC renewal proof + testimonials — PRD §6.5. */
export default function LogoWall() {
  return (
    <section className="bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">
            Clients who renewed year after year
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {clients.map((c, i) => (
            <Reveal key={c} delay={i * 60}>
              <div className="flex h-24 items-center justify-center rounded-xl border border-tan bg-white px-4 text-center font-display text-[15px] font-semibold tracking-[0.06em] text-warmgrey">
                {c}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.company} delay={i * 90}>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
