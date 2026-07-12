import { useEffect } from 'react'
import ServicesHero from '../components/services/ServicesHero.jsx'
import ServiceDetailCard from '../components/services/ServiceDetailCard.jsx'
import CTABand from '../components/ui/CTABand.jsx'
import { services } from '../data/services.js'

/** 7 disciplines — PRD §6.2. */
export default function Services() {
  useEffect(() => { document.title = 'Services — Phoenix Engineers' }, [])
  return (
    <>
      <ServicesHero />
      <section className="bg-cream px-6 py-24 md:px-12">
        <div className="mx-auto max-w-5xl">
          {services.map((s, i) => (
            <ServiceDetailCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </section>
      <CTABand />
    </>
  )
}
