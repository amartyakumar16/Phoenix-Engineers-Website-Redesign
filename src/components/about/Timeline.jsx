import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import useInView from '../../hooks/useInView.js'
import { timeline } from '../../data/company.js'

/** Company history timeline — PRD §6.1 / §7.
 *  The ember spine draws itself top-to-bottom on scroll; nodes pulse. */
export default function Timeline() {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Our journey" title="From one office to industry-wide trust." />
        <div ref={ref} className="relative mt-12 pl-8">
          {/* static track */}
          <span aria-hidden="true" className="absolute left-0 top-1 bottom-2 w-[2px] rounded bg-tan" />
          {/* animated ember fill grows on scroll */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-1 bottom-2 w-[2px] origin-top rounded bg-gradient-to-b from-ember to-ember/30 transition-transform duration-[1500ms] ease-out motion-reduce:transition-none"
            style={{ transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
          />
          <ol className="space-y-0">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 90}>
                <li className="group relative pb-9 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-[3px] border-ember bg-cream transition-transform duration-300 group-hover:scale-125"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[43px] top-[2px] h-5 w-5 rounded-full bg-ember/25 animate-pulse-dot motion-reduce:animate-none"
                  />
                  <p className="font-display text-xl font-bold text-ember transition-transform duration-300 group-hover:translate-x-1">
                    {t.year}
                  </p>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-warmgrey">{t.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
