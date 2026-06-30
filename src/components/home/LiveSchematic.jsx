import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import SectionHeading from '../ui/SectionHeading.jsx'

/** Signature moment: a fire-protection loop shown two ways.
 *  • "Live flow" — self-drawing on scroll, then a colour layer fades in with
 *    flowing water, running pumps, pulsing hydrants and sprinkler spray.
 *  • "Blueprint" — a dark engineering-drawing view (title block, DN150 tags,
 *    gate valve, RCC reserve tank, dimension line).
 *  Both degrade to a static diagram under reduced-motion — PRD §5.6 / §8. */
export default function LiveSchematic() {
  const [ref, inView] = useInView({ threshold: 0.35 })
  const [view, setView] = useState('live')
  const blueprint = view === 'blueprint'

  return (
    <section className="border-t border-tan bg-[#ECE8DE] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Live schematic"
            title="Watch a fire protection loop come together."
            lede="Tank, pumps, main, hydrants and sprinklers — one hydraulically balanced loop, engineered as a single system."
          />
          <ViewToggle view={view} setView={setView} />
        </div>

        <div
          ref={ref}
          className={`mt-10 overflow-hidden rounded-2xl border p-4 transition-colors duration-300 md:p-8 ${
            blueprint ? 'border-graphite/40 bg-[#1a1712]' : 'border-tan bg-white'
          }`}
        >
          {blueprint ? <BlueprintView inView={inView} /> : <LiveView inView={inView} />}

          {!blueprint && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-t border-tan pt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-warmgrey">
              <Legend color="#1f6fb0" label="Stored water" />
              <Legend color="#E8442A" label="Pressurised main" />
              <Legend color="#4aa3e0" label="Discharge" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* View switcher                                                       */
/* ------------------------------------------------------------------ */
function ViewToggle({ view, setView }) {
  const opts = [
    { key: 'live', label: 'Live flow' },
    { key: 'blueprint', label: 'Blueprint' },
  ]
  return (
    <div className="inline-flex flex-none rounded-full border border-tan bg-white p-1" role="tablist" aria-label="Schematic view">
      {opts.map((o) => {
        const active = view === o.key
        return (
          <button
            key={o.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setView(o.key)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 ${
              active ? 'bg-ember text-white' : 'text-warmgrey hover:text-graphite'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Live flow view (colour + animation)                                */
/* ------------------------------------------------------------------ */
function LiveView({ inView }) {
  const draw = (extra = '') => `schematic-path ${inView ? 'schematic-draw' : ''} ${extra}`
  const hydrantsX = [540, 660, 780]
  const sprinklersX = [540, 660, 780]

  return (
    <svg
      viewBox="0 0 900 340"
      role="img"
      aria-label="Schematic of a fire protection loop: water tank feeding fire pumps into a ring main serving hydrants and sprinklers"
      className="w-full"
    >
      <defs>
        <linearGradient id="phx-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4aa3e0" />
          <stop offset="100%" stopColor="#1f6fb0" />
        </linearGradient>
        <radialGradient id="phx-pump" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#ff7a5c" />
          <stop offset="100%" stopColor="#E8442A" />
        </radialGradient>
        <filter id="phx-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="phx-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="rgba(23,21,15,0.05)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="900" height="340" fill="url(#phx-grid)" />

      {/* ---- base structure (draws in, graphite) ---- */}
      <rect x="40" y="120" width="110" height="100" rx="8" className={draw()} style={{ '--len': 420, '--delay': '0s' }} />
      {!inView && (
        <>
          <text x="95" y="172" textAnchor="middle" className="schematic-label">WATER</text>
          <text x="95" y="192" textAnchor="middle" className="schematic-label">TANK</text>
        </>
      )}
      <path d="M150 170 H 230" className={draw()} style={{ '--len': 80, '--delay': '.5s' }} />
      <rect x="230" y="130" width="130" height="80" rx="8" className={draw()} style={{ '--len': 420, '--delay': '.7s' }} />
      <circle cx="270" cy="170" r="16" className={draw()} style={{ '--len': 101, '--delay': '1.1s' }} />
      <circle cx="320" cy="170" r="16" className={draw()} style={{ '--len': 101, '--delay': '1.25s' }} />
      <text x="295" y="228" textAnchor="middle" className="schematic-label">FIRE PUMPS · MAIN + JOCKEY + DIESEL</text>
      <path
        d="M360 170 H 460 V 60 H 830 V 280 H 460 V 170"
        className={draw()}
        style={{ '--len': 1300, '--delay': '1.5s' }}
      />
      {hydrantsX.map((x, i) => (
        <path key={`hr-${x}`} d={`M${x} 60 V 95`} className={draw()} style={{ '--len': 35, '--delay': `${2.4 + i * 0.15}s` }} />
      ))}
      <text x="660" y="140" textAnchor="middle" className="schematic-label">YARD HYDRANTS</text>
      {sprinklersX.map((x, i) => (
        <g key={`sr-${x}`}>
          <path d={`M${x} 280 V 245`} className={draw()} style={{ '--len': 35, '--delay': `${2.9 + i * 0.15}s` }} />
          <path
            d={`M${x - 14} 238 h28 M${x} 238 l-10 -14 M${x} 238 l10 -14`}
            className={draw()}
            style={{ '--len': 80, '--delay': `${3 + i * 0.15}s` }}
          />
        </g>
      ))}
      <text x="660" y="315" textAnchor="middle" className="schematic-label">SPRINKLER ZONES</text>

      {/* ---- live colour layer (fades in after the draw) ---- */}
      {inView && (
        <g className="schematic-live">
          <clipPath id="phx-tankclip">
            <rect x="40" y="120" width="110" height="100" rx="8" />
          </clipPath>
          <g clipPath="url(#phx-tankclip)">
            <rect x="40" y="150" width="110" height="70" fill="url(#phx-water)" opacity="0.9" />
            <path className="schematic-wave" d="M40 150 q 27 -6 55 0 t 55 0 V 160 H 40 Z" fill="#7cc0ee" opacity="0.7" />
          </g>
          <text x="95" y="180" textAnchor="middle" className="schematic-label" fill="#ffffff">WATER</text>
          <text x="95" y="200" textAnchor="middle" className="schematic-label" fill="#ffffff">TANK</text>

          <path className="schematic-flow" d="M150 170 H 460" filter="url(#phx-glow)" />
          <path className="schematic-flow" d="M460 170 V 60 H 830 V 280 H 460 V 170" filter="url(#phx-glow)" />

          {[270, 320].map((cx) => (
            <g key={`pump-${cx}`}>
              <circle cx={cx} cy="170" r="15" fill="url(#phx-pump)" filter="url(#phx-glow)" />
              <g className="schematic-spin">
                <path
                  d={`M${cx} 161 V179 M${cx - 9} 170 H${cx + 9} M${cx - 6} 164 l12 12 M${cx - 6} 176 l12 -12`}
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </g>
              <circle cx={cx} cy="170" r="3" fill="#fff" />
            </g>
          ))}

          {hydrantsX.map((x) => (
            <g key={`hyd-${x}`}>
              <circle cx={x} cy="105" r="12" fill="#E8442A" opacity="0.25" className="schematic-pulse" />
              <circle cx={x} cy="105" r="8" fill="#E8442A" filter="url(#phx-glow)" />
              <circle cx={x} cy="105" r="3" fill="#fff" opacity="0.85" />
            </g>
          ))}

          {sprinklersX.map((x, gi) => (
            <g key={`spr-${x}`}>
              <circle cx={x} cy="240" r="5" fill="#1f6fb0" filter="url(#phx-glow)" />
              {[-8, 0, 8].map((dx, di) => (
                <circle
                  key={`${x}-${dx}`}
                  cx={x + dx}
                  cy="250"
                  r="2.4"
                  fill="#4aa3e0"
                  className="schematic-drop"
                  style={{ animationDelay: `${2.9 + gi * 0.2 + di * 0.35}s` }}
                />
              ))}
            </g>
          ))}

          <circle r="4.5" fill="#E8442A" filter="url(#phx-glow)" className="motion-reduce:hidden">
            <animateMotion dur="5.5s" begin="0s" repeatCount="indefinite" path="M460 170 V 60 H 830 V 280 H 460 V 170" />
          </circle>
          <circle r="4.5" fill="#ff7a5c" filter="url(#phx-glow)" className="motion-reduce:hidden">
            <animateMotion dur="5.5s" begin="2.75s" repeatCount="indefinite" path="M460 170 V 60 H 830 V 280 H 460 V 170" />
          </circle>
        </g>
      )}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Blueprint view (engineering drawing)                               */
/* ------------------------------------------------------------------ */
function BlueprintView({ inView }) {
  const sprinklersX = [235, 320, 405, 490, 575]
  const headerY = 150
  const cross = (x, y) => `M${x - 7} ${y} H${x + 7} M${x} ${y - 7} V${y + 7}`

  return (
    <svg
      viewBox="0 0 900 520"
      role="img"
      aria-label="Engineering blueprint of the fire pump house: reserve tank, main fire pump, gate valve, riser and sprinkler header"
      className="w-full"
    >
      <defs>
        <pattern id="bp-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="rgba(217,210,194,0.06)" strokeWidth="1" />
        </pattern>
      </defs>

      {/* grid + drawing frame */}
      <rect x="0" y="0" width="900" height="520" fill="url(#bp-grid)" />
      <rect x="34" y="34" width="832" height="452" rx="10" className="blueprint-thin" />
      {[[58, 58], [842, 58], [58, 462], [842, 462]].map(([x, y]) => (
        <path key={`c-${x}-${y}`} d={cross(x, y)} className="blueprint-thin" />
      ))}

      {/* title block */}
      <g>
        <rect x="612" y="52" width="238" height="72" className="blueprint-thin" />
        <line x1="612" y1="76" x2="850" y2="76" className="blueprint-thin" />
        <line x1="612" y1="100" x2="850" y2="100" className="blueprint-thin" />
        <text x="624" y="69" className="blueprint-label strong">PHOENIX ENGINEERS</text>
        <text x="624" y="92" className="blueprint-label">FIRE PUMP HOUSE LAYOUT</text>
        <text x="624" y="116" className="blueprint-label dim">DWG PHX-FP-001 · SCALE 1:100</text>
      </g>

      {/* sprinkler header + pendants */}
      <text x="360" y="132" textAnchor="middle" className="blueprint-label">SPRINKLER HEADER · DN150</text>
      <path d={`M180 ${headerY} H 600`} className="blueprint-line" />
      {sprinklersX.map((x) => (
        <g key={`bp-spr-${x}`}>
          <path d={`M${x} ${headerY} V ${headerY + 22}`} className="blueprint-line" />
          <path d={`M${x - 11} ${headerY + 22} H ${x + 11} M${x - 7} ${headerY + 22} l-4 7 M${x + 7} ${headerY + 22} l4 7`} className="blueprint-line" />
          {[8, 14, 20].map((r) => (
            <path
              key={`${x}-arc-${r}`}
              d={`M${x - r} ${headerY + 34} Q ${x} ${headerY + 34 + r * 0.7} ${x + r} ${headerY + 34}`}
              className="blueprint-thin"
              strokeDasharray="2 3"
            />
          ))}
        </g>
      ))}

      {/* header -> hose drop */}
      <path d="M600 150 H 665 V 205" className="blueprint-line" />
      <circle cx="665" cy="214" r="9" className="blueprint-line blueprint-ember" />
      <text x="665" y="240" textAnchor="middle" className="blueprint-label dim">HOSE</text>

      {/* riser */}
      <path d="M180 150 V 330" className="blueprint-line" />
      <text x="168" y="245" textAnchor="middle" className="blueprint-label dim" transform="rotate(-90 168 245)">
        RISER DN150
      </text>
      <path d="M180 250 l-5 9 h10 Z" className="blueprint-ember" fill="#e8442a" />

      {/* main fire pump */}
      <circle cx="180" cy="352" r="22" className="blueprint-line blueprint-ember" />
      <path d="M172 342 v20 l17 -10 Z" fill="#e8442a" />
      <text x="180" y="392" textAnchor="middle" className="blueprint-label">MAIN FIRE PUMP</text>
      <text x="180" y="406" textAnchor="middle" className="blueprint-label dim">2850 LPM @ 7 BAR</text>

      {/* main run: pump -> gate valve -> reserve tank */}
      <path d="M202 352 H 620" className="blueprint-line" />
      {inView && (
        <path d="M180 330 V 155 M180 155 H 600" className="blueprint-line blueprint-ember blueprint-dash motion-reduce:hidden" opacity="0.9" />
      )}

      {/* gate valve */}
      <text x="392" y="334" textAnchor="middle" className="blueprint-label dim">GATE VALVE</text>
      <path d="M378 342 V362 L392 352 Z M406 342 V362 L392 352 Z" className="blueprint-line" />
      <path d="M350 352 l12 0 M356 347 l6 5 -6 5" className="blueprint-ember" fill="none" strokeWidth="1.4" />

      {/* RCC reserve tank */}
      <text x="695" y="286" textAnchor="middle" className="blueprint-label">RCC RESERVE TANK</text>
      <rect x="620" y="298" width="152" height="104" className="blueprint-line" />
      <line x1="624" y1="330" x2="768" y2="330" className="blueprint-thin" strokeDasharray="5 5" />
      {[344, 356, 368, 380, 392].map((y) => (
        <line key={`w-${y}`} x1="624" y1={y} x2="768" y2={y} className="blueprint-thin" />
      ))}
      <text x="628" y="418" className="blueprint-label dim">200 m³</text>

      {/* dimension line */}
      <path d="M180 402 V 448 M620 402 V 448" className="blueprint-thin" />
      <path d="M180 440 H 620" className="blueprint-thin" />
      <path d="M180 440 l10 -4 v8 Z M620 440 l-10 -4 v8 Z" className="blueprint-thin" fill="rgba(217,210,194,0.45)" />
      <rect x="372" y="431" width="56" height="16" fill="#1a1712" />
      <text x="400" y="443" textAnchor="middle" className="blueprint-label dim">24 000</text>
    </svg>
  )
}

function Legend({ color, label }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  )
}
