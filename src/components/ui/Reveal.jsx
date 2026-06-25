import useInView from '../../hooks/useInView.js'

/** Subtle fade/translate-in on scroll — PRD §8 (short durations, runs once). */
export default function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 motion-reduce:transition-none ${
        inView ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-6 scale-[.98] opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms`, transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
    >
      {children}
    </div>
  )
}
