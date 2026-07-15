import Reveal from '../ui/Reveal.jsx'
import StatCounter from '../ui/StatCounter.jsx'
import { stats } from '../../data/company.js'

/** About split hero — PRD §6.1. "Command centre" treatment: blueprint grid,
 *  ambient ember glow, rotating dial ornament and rising embers. */
export default function AboutHero() {
  return (
    <header className="relative overflow-hidden border-b border-tan bg-[#F7F4EC] px-6 pb-14 pt-16 md:px-12 hero-grid">
      {/* ambient glow + dial + embers (decorative) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 h-[380px] bg-[radial-gradient(ellipse_55%_100%_at_70%_0,rgba(232,68,42,0.12),rgba(232,68,42,0)_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute -right-44 -top-56 h-[560px] w-[560px] animate-spin-slow motion-reduce:animate-none" viewBox="0 0 560 560" fill="none">
          <circle cx="280" cy="280" r="268" stroke="rgba(232,68,42,.20)" strokeWidth="1.5" strokeDasharray="3 11" />
          <circle cx="280" cy="280" r="196" stroke="rgba(232,68,42,.12)" strokeWidth="1.5" strokeDasharray="3 11" />
        </svg>
        {[10, 24, 39, 58, 73, 88].map((left, i) => (
          <span
            key={left}
            className="ember-particle motion-reduce:hidden"
            style={{ left: `${left}%`, animationDuration: `${9 + (i % 4) * 1.6}s`, animationDelay: `${(i * 1.9) % 8}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.22em] text-warmgrey">HOME → ABOUT US</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tightest md:text-[54px]">
            The team behind the <span className="text-ember">systems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-warmgrey">
            Fire engineering and consulting since 2010 — one accountable partner from hazard survey
            to lifetime maintenance.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-graphite">
            {['Since 2010', 'ISO 9001:2015', 'Jamshedpur, Jharkhand'].map((b) => (
              <span
                key={b}
                className="rounded-full border border-tan bg-white px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-ember/50 hover:shadow-[0_10px_24px_-16px_rgba(23,21,15,0.4)]"
              >
                {b}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[#E0D8C6] pt-10 md:grid-cols-4">
          {stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </header>
  )
}
