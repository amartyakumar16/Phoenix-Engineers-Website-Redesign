import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

/** Company overview + Mission & Quality Policy — PRD §6.1. */
export default function MissionQuality() {
  return (
    <section className="bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Company overview" title="Built to protect India's heavy industry." />
        <div className="mt-9 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-[15.5px] leading-relaxed text-warmgrey">
              <p>
                Among fire fighting engineering and consulting companies, Phoenix Engineers has grown
                since 2010 into one of the region's leading firms. Our strength is a team of experts
                who engineer solutions across every type of fire fighting system — designed to
                national and international codes including{' '}
                <strong className="text-graphite">NBC, TAC, NFPA and FM</strong>.
              </p>
              <p>
                We maintain stringent quality standards without compromising customer satisfaction —
                driving long-term client relationships across steel, power and process industries.
              </p>
              <p>
                A dedicated division handles environmental projects like dust suppression — making
                Phoenix a genuine <strong className="text-graphite">one-stop partner</strong>:
                consultation, surveys, feasibility studies, design, supply, installation and
                maintenance.
              </p>
            </div>
          </Reveal>
          <div className="space-y-5">
            <Reveal delay={80}>
              <div className="group rounded-xl border border-tan bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_24px_48px_-28px_rgba(23,21,15,0.45)]">
                <h3 className="font-display text-lg font-bold text-graphite">Our Mission</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-warmgrey">
                  To create awareness of how essential fire protection is — and make dependable
                  safety accessible to every facility we serve.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="group rounded-xl border border-tan bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_24px_48px_-28px_rgba(23,21,15,0.45)]">
                <h3 className="font-display text-lg font-bold text-graphite">Quality Policy</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-warmgrey">
                  ISO 9001:2015 governs every stage — documented engineering, inspected supply,
                  tested installation, scheduled maintenance. Stringent standards, never at the cost
                  of customer satisfaction.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
