import StatCounter from '../ui/StatCounter.jsx'
import { stats } from '../../data/company.js'

/** High-contrast stats band with count-up numerals — PRD §5.8. */
export default function StatsBand() {
  return (
    <section className="bg-ember px-6 py-16 md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((s) => (
          <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} light />
        ))}
      </div>
    </section>
  )
}
