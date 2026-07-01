import { company } from '../../data/company.js'

/** 24/7 emergency / AMC bar — separate from the main quote CTA — PRD §5.11 / §10.1. */
export default function EmergencyBar() {
  return (
    <section className="bg-graphite px-6 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <span className="relative mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ember/15 text-xl">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ember/20 animate-pulse-dot motion-reduce:animate-none" />
            <span className="relative">🚨</span>
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-cream md:text-2xl">
              System down? AMC breakdown support, 24/7.
            </h2>
            <p className="mt-1.5 text-sm text-tan/80">
              Faulty pump, panel in fault, refill due — one call and a Phoenix engineer is on it.
            </p>
          </div>
        </div>
        <a
          href={company.phoneHref}
          className="flex-none rounded-md bg-ember px-7 py-3.5 font-display font-semibold text-white transition-colors hover:bg-[#C93518]"
        >
          ☏ {company.phone}
        </a>
      </div>
    </section>
  )
}
