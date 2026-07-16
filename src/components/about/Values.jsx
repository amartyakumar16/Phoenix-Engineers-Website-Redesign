import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { values } from '../../data/company.js'

const icons = [ShieldIcon, SpecIcon, AccountabilityIcon, UpskillIcon]

/** Four core values — PRD §6.1. Flip cards: an icon face by default,
 *  rotates in 3D on hover/focus to reveal the written value. */
export default function Values() {
  return (
    <section className="bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="What we stand for" title="Four values. No exceptions." />
        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={v.name} delay={i * 70}>
                <div
                  tabIndex={0}
                  className="group h-[300px] rounded-xl outline-none [perspective:1200px]"
                >
                  <div className="relative h-full w-full rounded-xl shadow-[0_10px_28px_-18px_rgba(23,21,15,0.35)] transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] group-focus-visible:ring-2 group-focus-visible:ring-ember group-focus-visible:ring-offset-2">
                    {/* front — photo face */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-graphite/10 p-6 text-center [backface-visibility:hidden]">
                      <img
                        src={v.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-graphite/75 via-graphite/80 to-graphite/95" />
                      <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 font-display text-sm font-bold text-cream/80 backdrop-blur-sm">
                        {i + 1}
                      </span>
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-ember/25 ring-1 ring-white/20 backdrop-blur-[2px]">
                        <Icon className="h-8 w-8 text-ember" />
                      </span>
                      <h3 className="relative mt-5 font-display text-[17px] font-bold text-cream">{v.name}</h3>
                      <span className="relative mt-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-tan/70">
                        Hover to read more
                      </span>
                    </div>

                    {/* back — written value */}
                    <div className="absolute inset-0 flex flex-col rounded-xl border border-tan bg-white p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-ember to-[#C93518] font-display font-bold text-white shadow-[0_8px_20px_-8px_rgba(232,68,42,0.6)]">
                        {i + 1}
                      </span>
                      <h3 className="mt-4 font-display text-[17px] font-bold text-graphite">{v.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-warmgrey">{v.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ShieldIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l7 3v5.5c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SpecIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="17" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function AccountabilityIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 4.5c1.2 3.6 2.6 6 4.3 7.7 1.7 1.7 4.1 3.1 7.7 4.3l1.5-2.4c.2-.4.1-.9-.3-1.1l-3-1.7c-.3-.2-.7-.1-.9.1l-1 1c-1.6-.9-2.8-2.1-3.7-3.7l1-1c.2-.2.3-.6.1-.9l-1.7-3c-.2-.4-.7-.5-1.1-.3L6.5 4.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="6" r="1.6" fill="currentColor" />
    </svg>
  )
}

function UpskillIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 18l5-5.5 3.5 3 6.5-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.5 7h4.5v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
