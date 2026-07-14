import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const gallery = [
  { src: '/img/gal-hydrant.png', alt: 'Hydrant and hose reel line' },
  { src: '/img/gal-alarm.png', alt: 'Fire alarm panel and call point' },
  { src: '/img/proj-radar.png', alt: 'Detection installation at a project site' },
  { src: '/img/gal-sprinkler.png', alt: 'Sprinkler head under test' },
  { src: '/img/proj-furnace.png', alt: 'Furnace area protection works' },
  { src: '/img/gal-extinguishers.png', alt: 'Serviced extinguisher rack' },
]

/** "From the field" gallery strip — PRD §6.4. */
export default function FieldTestimonials() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Gallery"
          title="From the field."
          lede="Pump rooms, hydrant lines, panels, drills — a working record of installations under way."
        />
        <div className="mt-11 grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 50}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-44 w-full rounded-xl border border-tan object-cover md:h-56" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
