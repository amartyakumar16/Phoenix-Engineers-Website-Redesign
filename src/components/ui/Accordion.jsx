import { useState } from 'react'

/** Accessible accordion — one item open at a time. Smooth height via grid rows — PRD §8. */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-tan rounded-xl border border-tan bg-white">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ember"
            >
              <span className="font-display text-[17px] font-semibold text-graphite">{item.q}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border transition-transform duration-200 ${
                  isOpen ? 'rotate-45 border-ember text-ember' : 'border-tan text-warmgrey'
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-warmgrey">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
