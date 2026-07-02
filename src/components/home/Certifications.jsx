import Badge from '../ui/Badge.jsx'
import Reveal from '../ui/Reveal.jsx'
import { ShieldIcon } from '../layout/TopUtilityBar.jsx'

const certs = [
  { code: 'NBC', name: 'National Building Code' },
  { code: 'TAC', name: 'Tariff Advisory Committee' },
  { code: 'NFPA', name: 'US Fire Codes' },
  { code: 'FM', name: 'FM Global Standards' },
]

/** Certification / standards badges — PRD §5.4. */
export default function Certifications() {
  return (
    <section className="bg-cream px-6 py-14 md:px-12">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-7">
        <span className="flex-none text-xs font-semibold tracking-[0.2em] text-[#8E8674]">
          DESIGNED &amp; CERTIFIED TO
        </span>
        <div className="flex flex-wrap gap-3.5">
          <Badge>
            <ShieldIcon size={20} className="text-ember" /> ISO 9001:2015
          </Badge>
          {certs.map((c) => (
            <Badge key={c.code}>
              {c.code} <span className="text-xs font-normal text-[#8E8674]">{c.name}</span>
            </Badge>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
