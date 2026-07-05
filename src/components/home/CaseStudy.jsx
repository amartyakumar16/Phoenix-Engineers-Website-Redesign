import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import { caseStudy } from '../../data/projects.js'

/** Single expanded case-study spotlight — PRD §5.13. */
export default function CaseStudy() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={caseStudy.eyebrow} title={caseStudy.title} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ol className="space-y-7">
            {caseStudy.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <li className="flex gap-5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 border-ember font-display font-bold text-ember">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-graphite">{s.title}</h3>
                    <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-warmgrey">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
            <Reveal delay={260}>
              <Button as="link" to="/contact" className="ml-14">Discuss your site →</Button>
            </Reveal>
          </ol>
          <Reveal delay={140}>
            <div className="grid gap-4 rounded-2xl bg-graphite p-8">
              {caseStudy.stats.map((s) => (
                <div key={s.label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <p className="font-display text-4xl font-bold text-cream">
                    {s.value}
                    <span className="ml-1 text-xl text-ember">{s.unit}</span>
                  </p>
                  <p className="mt-1 text-sm text-tan/70">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
