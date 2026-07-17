import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { standardsExplained } from '../../data/company.js'

/** Standards explained — PRD §6.1. Flip cards: a rotating certification-seal
 *  face by default, rotates in 3D on hover/focus to reveal the explanation. */
export default function Standards() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Codes we design to" title="What each standard means for you." />
        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {standardsExplained.map((s, i) => (
            <Reveal key={s.code} delay={i * 60}>
              <div tabIndex={0} className="group h-[300px] rounded-xl outline-none [perspective:1200px]">
                <div className="relative h-full w-full rounded-xl shadow-[0_10px_28px_-18px_rgba(23,21,15,0.35)] transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] group-focus-visible:ring-2 group-focus-visible:ring-ember group-focus-visible:ring-offset-2">
                  {/* front — certification seal over a real photo */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-graphite/10 p-6 text-center [backface-visibility:hidden]">
                    <img
                      src={s.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-graphite/75 via-graphite/80 to-graphite/95" />
                    <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-ember/70 animate-pulse-dot motion-reduce:animate-none" aria-hidden="true" />

                    <span className="relative flex h-24 w-24 items-center justify-center">
                      <svg className="absolute h-24 w-24 animate-spin-slow motion-reduce:animate-none" viewBox="0 0 120 120" aria-hidden="true">
                        <circle cx="60" cy="60" r="55" fill="none" stroke="rgba(232,68,42,.4)" strokeWidth="1.4" strokeDasharray="2 7" />
                      </svg>
                      <svg className="absolute h-[72px] w-[72px]" viewBox="0 0 120 120" aria-hidden="true">
                        <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(244,241,234,.18)" strokeWidth="1.2" />
                      </svg>
                      <span className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-gradient-to-br from-ember to-[#C93518] shadow-[0_10px_26px_-8px_rgba(232,68,42,0.7)]">
                        <span className="font-display text-sm font-extrabold tracking-tight text-white">{s.code}</span>
                      </span>
                    </span>

                    <p className="relative mt-5 max-w-[88%] text-[13px] font-semibold leading-snug text-cream/90">{s.name}</p>
                    <span className="relative mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-tan/70">
                      Hover for details
                    </span>
                  </div>

                  {/* back — explanation */}
                  <div className="absolute inset-0 overflow-hidden rounded-xl border border-tan bg-white p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 -right-3 select-none font-display text-[92px] font-black leading-none text-ember/[0.06]"
                    >
                      {s.code}
                    </span>
                    <p className="relative font-display text-xl font-bold text-graphite">
                      <span className="text-ember">{s.code}</span>{' '}
                      <span className="text-base font-semibold text-warmgrey">{s.name}</span>
                    </p>
                    <p className="relative mt-2.5 text-sm leading-relaxed text-warmgrey">{s.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
