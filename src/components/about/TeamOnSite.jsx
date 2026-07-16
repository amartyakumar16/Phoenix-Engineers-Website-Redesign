import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const photos = [
  { src: '/img/gal-gear.png', alt: 'Protective gear ready on site' },
  { src: '/img/proj-furnace.png', alt: 'Engineers at a furnace installation' },
  { src: '/img/gal-hydrant.png', alt: 'Hydrant line commissioning' },
  { src: '/img/proj-spray.png', alt: 'Water spray system testing' },
]

/** On-site team gallery — PRD §6.1. Replace with real site photos (PRD §12). */
export default function TeamOnSite() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Our highlights" title="Phoenix on site." />
        <div className="mt-11 grid grid-cols-2 gap-4 md:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 60}>
              <figure className="group relative h-44 overflow-hidden rounded-xl border border-tan md:h-52">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 px-4 pb-4 text-[13px] font-semibold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
