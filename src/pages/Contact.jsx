import { useEffect } from 'react'
import ContactHero from '../components/contact/ContactHero.jsx'
import QuoteForm from '../components/contact/QuoteForm.jsx'
import ContactCard from '../components/contact/ContactCard.jsx'

/** Quote form + contact details + map — PRD §6.6. */
export default function Contact() {
  useEffect(() => { document.title = 'Contact — Phoenix Engineers' }, [])
  return (
    <>
      <ContactHero />
      <section className="bg-cream px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
          <QuoteForm />
          <ContactCard />
        </div>
      </section>
    </>
  )
}
