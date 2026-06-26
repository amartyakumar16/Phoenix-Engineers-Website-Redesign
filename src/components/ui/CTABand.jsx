import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import { company } from '../../data/company.js'

/** Closing full-width CTA — PRD §5.16. */
export default function CTABand() {
  return (
    <section className="relative overflow-hidden bg-ember px-6 py-20 md:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-white/10 blur-3xl animate-glow-pulse motion-reduce:animate-none"
      />
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tightest text-white md:text-4xl">
            Protect what you've built.
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/85">
            Get a free site risk assessment — a Phoenix engineer walks your facility and reports
            what's covered, what's not, and what it costs to fix.
          </p>
        </div>
        <div className="flex flex-none flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button as="link" to="/contact" variant="light">
            Book free assessment
          </Button>
          <a href={company.phoneHref} className="font-display font-semibold text-white transition-colors hover:text-cream">
            ☏ {company.phone}
          </a>
        </div>
      </Reveal>
    </section>
  )
}
