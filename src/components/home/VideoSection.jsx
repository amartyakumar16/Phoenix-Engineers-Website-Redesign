import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'

/** Featured video block, poster + play state — PRD §5.10. Swap in a real embed URL when available (PRD §12). */
export default function VideoSection() {
  const [playing, setPlaying] = useState(false)
  return (
    <section className="border-t border-tan bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="On site" title="Ninety seconds inside a Phoenix installation." />
        <div className="relative mt-11 overflow-hidden rounded-2xl border border-tan shadow-[0_30px_60px_-40px_rgba(23,21,15,0.5)]">
          {playing ? (
            <div className="flex h-[300px] items-center justify-center bg-graphite text-center text-cream md:h-[480px]">
              <p className="max-w-sm px-6 text-sm text-tan">
                Video embed goes here — final film asset pending (PRD §12 / §14).
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play installation video"
              className="group relative block w-full"
            >
              <img
                src="/img/video-poster.png"
                alt=""
                className="h-[300px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:h-[480px]"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-graphite/30 transition-colors group-hover:bg-graphite/20" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ember text-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 animate-pulse-dot motion-reduce:animate-none">
                ▶
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
