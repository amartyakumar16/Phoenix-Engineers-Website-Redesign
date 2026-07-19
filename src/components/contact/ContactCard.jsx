import Reveal from '../ui/Reveal.jsx'
import { company } from '../../data/company.js'

/** Office / emergency contact details + careers path — PRD §6.6. */
export default function ContactCard() {
  return (
    <div className="space-y-6">
      <Reveal delay={80}>
        <div className="rounded-2xl border border-tan bg-white p-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember">Visit our office</p>
          <address className="mt-4 space-y-3 text-[15px] not-italic text-warmgrey">
            <p>
              {company.address[0]}
              <br />
              {company.address[1]}
            </p>
            <p><a href={company.phoneHref} className="font-semibold text-graphite hover:text-ember">{company.phone}</a></p>
            <p><a href={`mailto:${company.email}`} className="hover:text-ember">{company.email}</a></p>
            <p>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="font-semibold text-ember hover:text-[#C93518]">
                WhatsApp us
              </a>
            </p>
            <p className="text-sm">{company.hours}</p>
          </address>
        </div>
      </Reveal>
      <Reveal delay={160}>
        <div className="overflow-hidden rounded-2xl border border-tan">
          <iframe
            title="Phoenix Engineers office location — Vijaya Garden, Baridih, Jamshedpur"
            src="https://www.google.com/maps?q=Vijaya+Garden,+Baridih,+Jamshedpur,+Jharkhand+831017&output=embed"
            className="h-56 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
      <Reveal delay={220}>
        <div className="rounded-2xl bg-graphite p-7">
          <h3 className="font-display text-lg font-bold text-cream">Careers at Phoenix</h3>
          <p className="mt-2 text-sm text-tan/80">Engineers, technicians &amp; site supervisors — send your CV.</p>
          <a href={`mailto:${company.email}?subject=Careers at Phoenix Engineers`} className="mt-4 inline-block font-semibold text-ember hover:text-[#FF6A50]">
            Apply →
          </a>
        </div>
      </Reveal>
    </div>
  )
}
