import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'

const slides = [
  { src: '/img/gal-extinguishers.jpg', alt: 'Portable fire extinguishers mounted at an industrial facility', title: 'Portable Extinguishers' },
  { src: '/img/gal-sprinkler.jpg', alt: 'Automatic fire sprinkler head mounted on a ceiling', title: 'Automatic Sprinklers' },
  { src: '/img/gal-hydrant.jpg', alt: 'Fire hydrant', title: 'Hydrant & Hose Reels' },
  { src: '/img/gal-alarm.jpg', alt: 'Manual fire alarm call point', title: 'Detection & Alarm' },
  { src: '/img/gal-gear.jpg', alt: 'Firefighter turnout gear and helmets in a storage cabinet', title: 'PPE & Protective Gear' },
]

/** Installation photography carousel — PRD §5.5. */
export default function GalleryStrip() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const cycleRef = useRef({})
  const go = (d) => setI((v) => (v + d + slides.length) % slides.length)

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 4500)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section className="border-t border-tan bg-cream px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Fire & safety in frame" title="Equipment, gear and systems we live with every day." />
        <div
          className="relative mt-11"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl border border-tan shadow-[0_30px_60px_-40px_rgba(23,21,15,0.4)]">
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${i * 100}%)` }}
            >
              {slides.map((s, idx) => {
                const active = idx === i
                if (active) cycleRef.current[idx] = (cycleRef.current[idx] || 0) + 1
                return (
                  <figure key={s.title} className="relative w-full flex-none overflow-hidden">
                    <img
                      key={active ? `play-${cycleRef.current[idx]}` : 'idle'}
                      src={s.src}
                      alt={s.alt}
                      loading="lazy"
                      className={`h-[280px] w-full bg-[#F7F4EC] object-cover md:h-[420px] ${
                        active ? 'animate-kenburns motion-reduce:animate-none' : ''
                      }`}
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 to-transparent px-8 pb-5 pt-14 font-display text-[19px] font-semibold text-[#2A2620]">
                      {s.title}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Show slide ${idx + 1}: ${s.title}`}
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-all ${idx === i ? 'w-7 bg-ember' : 'w-2 bg-tan hover:bg-warmgrey/50'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <ArrowBtn dir="prev" onClick={() => go(-1)} />
              <ArrowBtn dir="next" onClick={() => go(1)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArrowBtn({ dir, onClick }) {
  return (
    <button
      type="button"
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-tan bg-white text-graphite transition-colors hover:border-ember hover:text-ember"
    >
      {dir === 'prev' ? '←' : '→'}
    </button>
  )
}
