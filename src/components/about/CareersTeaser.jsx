import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { company } from '../../data/company.js'

/** Careers teaser — PRD §6.1. */
export default function CareersTeaser() {
  return (
    <section id="careers" className="relative overflow-hidden bg-graphite px-6 py-20 md:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-ember/15 blur-3xl animate-glow-pulse motion-reduce:animate-none" />
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">Join the team</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest text-cream">
            Growing team. Serious engineers only.
          </h2>
          <p className="mt-4 max-w-xl text-[15px] text-tan/80">
            Engineers, technicians &amp; site supervisors — send your CV.
          </p>
        </div>
        <Button href={`mailto:${company.email}?subject=Careers at Phoenix Engineers`}>Apply →</Button>
      </Reveal>
    </section>
  )
}
