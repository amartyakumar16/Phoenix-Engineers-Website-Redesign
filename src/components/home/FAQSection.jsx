import Accordion from '../ui/Accordion.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { faqs } from '../../data/faq.js'
import { company } from '../../data/company.js'

/** Pre-quote FAQ accordion — PRD §5.15. */
export default function FAQSection() {
  return (
    <section className="border-t border-tan bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHeading eyebrow="Common questions" title="Before you ask for a quote." />
          <p className="mt-6 text-[15px] text-warmgrey">
            Can't find your question? Call us — an engineer answers, not a call centre.
          </p>
          <a href={company.phoneHref} className="mt-3 inline-block font-display font-semibold text-ember hover:text-[#C93518]">
            ☏ {company.phone}
          </a>
        </div>
        <Accordion items={faqs} />
      </div>
    </section>
  )
}
