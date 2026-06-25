import { useEffect, useState } from 'react'
import useInView from '../../hooks/useInView.js'

/** Counts up from 0 once the element enters the viewport — PRD §8. */
export default function StatCounter({ value, label, suffix = '+', light = false }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCount(value)
      return
    }
    const duration = 1400
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <div ref={ref}>
      <p className={`font-display text-[44px] font-bold leading-none ${light ? 'text-white' : 'text-graphite'}`}>
        {count}
        <span className={light ? 'text-cream/80' : 'text-ember'}>{suffix}</span>
      </p>
      <p className={`mt-2 text-[13.5px] ${light ? 'text-white/80' : 'text-warmgrey'}`}>{label}</p>
    </div>
  )
}
