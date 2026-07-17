import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const rows = [
  { cap: 'Hazard survey & risk analysis', phoenix: '✓', typical: 'Extra cost' },
  { cap: 'System design & hydraulic calc', phoenix: '✓', typical: 'Separate consultant' },
  { cap: 'Equipment supply (pumps, panels…)', phoenix: '✓', typical: '✓' },
  { cap: 'Site installation & commissioning', phoenix: '✓', typical: 'Separate contractor' },
  { cap: 'Annual maintenance & 24/7 breakdown', phoenix: '✓', typical: 'Yet another vendor' },
  { cap: 'Single point of accountability', phoenix: '✓', typical: '✗' },
]

/** "One contract vs three vendors" comparison — PRD §6.1. */
export default function OneContractComparison() {
  return (
    <section className="bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Why Phoenix" title="One contract vs. three vendors." />
        <Reveal delay={100}>
          <div className="mt-11 overflow-x-auto rounded-xl border border-tan bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-tan text-xs font-bold uppercase tracking-[0.16em] text-warmgrey">
                  <th scope="col" className="px-6 py-4">Capability</th>
                  <th scope="col" className="px-6 py-4 text-ember">Phoenix</th>
                  <th scope="col" className="px-6 py-4">Typical vendor</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.cap} className="border-b border-tan/60 transition-colors duration-150 last:border-0 hover:bg-ember/[0.04]">
                    <td className="px-6 py-4 font-medium text-graphite">{r.cap}</td>
                    <td className="px-6 py-4 text-lg font-bold text-ember">{r.phoenix}</td>
                    <td className="px-6 py-4 text-warmgrey">{r.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
