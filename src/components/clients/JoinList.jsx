import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

/** "Join the list" CTA — PRD §6.5. */
export default function JoinList() {
  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-20 md:px-12">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tightest text-graphite">Join the list.</h2>
          <p className="mt-3 max-w-xl text-[15.5px] text-warmgrey">
            Start with a free site risk assessment — see exactly what's covered and what's not.
          </p>
        </div>
        <Button as="link" to="/contact">Book free assessment</Button>
      </Reveal>
    </section>
  )
}
