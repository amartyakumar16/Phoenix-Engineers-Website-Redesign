import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const points = [
  { title: 'Standards-first engineering', body: 'every design referenced to NBC, TAC, NFPA and FM Global requirements.' },
  { title: 'One accountable partner', body: 'survey, design, supply, install and AMC by the same in-house team.' },
  { title: 'ISO 9001:2015 certified QMS', body: 'documented, auditable quality on every job.' },
  { title: 'On-time, on-spec delivery', body: 'a schedule record our clients renew AMCs on.' },
]

/** Checklist proof points — PRD §5.9. */
export default function WhyPhoenix() {
  return (
    <section className="bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Why Phoenix"
            title="Built for plants where failure isn't an option."
            lede="Steel, power, cement and process facilities run hot, dusty and non-stop. Our systems are engineered for that reality — and maintained so they work on the one day they must."
          />
          <ul className="mt-9 space-y-5">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-ember text-sm font-bold text-white">✓</span>
                  <p className="text-[15.5px] leading-relaxed text-warmgrey">
                    <strong className="font-display text-graphite">{p.title}</strong> — {p.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-2xl border border-tan shadow-[0_30px_60px_-40px_rgba(23,21,15,0.4)]">
            <img
              src="/img/why-blueprint.png"
              alt="Fire protection system engineering blueprint"
              loading="lazy"
              className="w-full transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
