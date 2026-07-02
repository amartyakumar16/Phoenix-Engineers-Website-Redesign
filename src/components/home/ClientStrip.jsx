import { Link } from 'react-router-dom'
import LogoMarquee from '../ui/LogoMarquee.jsx'
import { clients } from '../../data/clients.js'

/** Auto-scrolling client logo marquee — PRD §5.3. */
export default function ClientStrip() {
  return (
    <div className="border-b border-t border-tan bg-cream px-6 py-6 md:px-12">
      <div className="mx-auto flex max-w-6xl items-center gap-6 md:gap-9">
        <span className="flex-none text-xs font-semibold tracking-[0.2em] text-[#8E8674]">TRUSTED BY</span>
        <LogoMarquee items={clients} />
        <Link to="/clients" className="group hidden flex-none items-center gap-1.5 text-[13.5px] font-semibold text-ember transition-colors hover:text-[#C93518] sm:flex">
          All clients <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  )
}
