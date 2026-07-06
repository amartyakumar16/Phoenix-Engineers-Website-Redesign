import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import TestimonialCard from '../ui/TestimonialCard.jsx'
import { testimonials } from '../../data/testimonials.js'
import { industries } from '../../data/industries.js'

/** Testimonials + industries tile grid — PRD §5.14. */
export default function TestimonialsIndustries() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl space-y-20">
        <div>
          <SectionHeading eyebrow="What clients say" title="Renewed year after year." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.company} delay={i * 90}>
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Industries we serve"
            title="Where we work."
            lede="From blast furnaces to switchyards — codes, dust, heat and uptime pressures we already know."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.n} delay={i * 60}>
                <div className="rounded-xl border border-tan bg-white p-5 transition-colors hover:border-ember">
                  <span className="font-display text-xs font-bold text-ember">{ind.n}</span>
                  <p className="mt-1.5 font-display font-semibold text-graphite">{ind.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
