/** Quote card — PRD §7. */
export default function TestimonialCard({ t }) {
  return (
    <figure className="rounded-xl border border-tan bg-white p-7">
      <span aria-hidden="true" className="font-display text-4xl font-bold leading-none text-ember">
        "
      </span>
      <blockquote className="mt-2 font-display text-[19px] font-medium leading-snug text-graphite">
        {t.quote}
      </blockquote>
      <figcaption className="mt-5 text-sm text-warmgrey">
        <span className="font-semibold text-graphite">{t.role}</span> · {t.company}
      </figcaption>
    </figure>
  )
}
