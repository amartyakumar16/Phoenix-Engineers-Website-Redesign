import Button from '../ui/Button.jsx'
import StatCounter from '../ui/StatCounter.jsx'
import { company, stats } from '../../data/company.js'
import { ShieldIcon } from '../layout/TopUtilityBar.jsx'

/** Hero — "Command Center" direction, blueprint grid + rising embers — PRD §5.2. */
export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-[#F7F4EC] px-6 pt-16 text-graphite md:px-12 md:pt-24 hero-grid">
      {/* ambient glow + dial ornaments + embers (decorative) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-32 h-[420px] bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(232,68,42,0.12),rgba(232,68,42,0)_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute -right-40 -top-52 h-[560px] w-[560px] animate-spin-slow motion-reduce:animate-none" viewBox="0 0 560 560" fill="none">
          <circle cx="280" cy="280" r="268" stroke="rgba(232,68,42,.22)" strokeWidth="1.5" strokeDasharray="3 11" />
          <circle cx="280" cy="280" r="196" stroke="rgba(232,68,42,.13)" strokeWidth="1.5" strokeDasharray="3 11" />
        </svg>
        {[6, 16, 27, 41, 55, 68, 79, 90].map((left, i) => (
          <span
            key={left}
            className="ember-particle motion-reduce:hidden"
            style={{ left: `${left}%`, animationDuration: `${9 + (i % 5) * 1.5}s`, animationDelay: `${(i * 1.7) % 8}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#E0D8C6] bg-white px-4 py-2 text-[12px] font-medium uppercase tracking-[0.18em] text-warmgrey">
            <span className="h-[7px] w-[7px] rounded-full bg-ember animate-pulse-dot motion-reduce:animate-none" />
            Jamshedpur · Serving India's heavy industry
          </p>
          <h1 className="mt-7 font-display text-[42px] font-bold leading-[1.04] tracking-tightest md:text-[56px] lg:text-[64px]">
            Fire protection, engineered <span className="text-ember">end-to-end.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-[1.65] text-warmgrey">
            Design, supply, installation and lifetime maintenance of complete fire detection &
            suppression systems — built to NBC, TAC, NFPA and FM standards.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button as="link" to="/products">Explore our systems</Button>
            <Button as="link" to="/contact" variant="secondary">Talk to an engineer</Button>
          </div>
          <p className="mt-6 flex items-center gap-2.5 text-[13.5px] text-warmgrey">
            <CheckIcon /> Free site risk assessment for industrial facilities
          </p>
        </div>

        <div className="relative pb-6 pl-6">
          <div aria-hidden="true" className="absolute inset-y-6 -right-4 left-0 rounded-xl border-2 border-ember opacity-55" />
          <div className="relative h-[320px] overflow-hidden rounded-lg shadow-[0_32px_64px_-28px_rgba(23,21,15,0.45)] md:h-[440px]">
            <img
              src="/img/hero-ember.png"
              alt="Industrial fire protection installation"
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
          <div className="absolute -left-2 bottom-1 flex items-center gap-3 rounded-lg border border-tan bg-white px-5 py-3.5 shadow-[0_16px_40px_-14px_rgba(23,21,15,0.4)] animate-float motion-reduce:animate-none">
            <ShieldIcon size={26} className="text-ember" />
            <span className="leading-tight">
              <strong className="font-display text-[15px]">{company.iso}</strong>
              <br />
              <span className="text-xs text-warmgrey">Certified quality management</span>
            </span>
          </div>
        </div>
      </div>

      {/* stats inside the hero, so proof lands in the first screen — wireframe 1b */}
      <div className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-8 border-t border-[#E0D8C6] py-10 md:grid-cols-4">
        {stats.map((s) => (
          <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
        ))}
      </div>
    </header>
  )
}

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E8442A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
)
