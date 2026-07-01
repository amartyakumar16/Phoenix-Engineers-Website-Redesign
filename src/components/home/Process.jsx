import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const steps = [
  { n: '01', name: 'Survey', desc: 'Walk the site, map hazards, note codes that apply.' },
  { n: '02', name: 'Design', desc: 'Hydraulics, drawings and BOQ engineered to standard.' },
  { n: '03', name: 'Supply', desc: 'Proven OEM equipment, inspected before dispatch.' },
  { n: '04', name: 'Install', desc: 'Execution, testing and commissioning with handover docs.' },
  { n: '05', name: 'Maintain', desc: 'AMC inspections and refills keep protection live, year after year.' },
]

/** 5-step accountable path — PRD §5.7. */
export default function Process() {
  return (
    <section className="border-t border-tan bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="How we work" title="One accountable path, survey to service." />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <li className="relative h-full rounded-xl border border-tan bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ember/40 hover:shadow-[0_24px_48px_-28px_rgba(23,21,15,0.4)]">
                <span className="font-display text-sm font-bold text-ember">{s.n}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-graphite">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warmgrey">{s.desc}</p>
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-tan lg:block">→</span>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
