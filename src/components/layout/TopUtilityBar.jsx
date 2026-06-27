import { company } from '../../data/company.js'

/** Slim contact strip above the nav — PRD §5.1. */
export default function TopUtilityBar() {
  return (
    <div className="flex items-center justify-between gap-4 bg-ember px-4 py-2 text-[13px] text-white/85 md:px-12">
      <div className="flex items-center gap-5">
        <a href={company.phoneHref} className="flex items-center gap-2 text-white hover:text-[#FFE3DC]">
          <PhoneIcon /> {company.phone}
        </a>
        <a href={`mailto:${company.email}`} className="hidden items-center gap-2 text-white hover:text-[#FFE3DC] sm:flex">
          <MailIcon /> {company.email}
        </a>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden md:inline">Mon–Sat · 9:00–19:00</span>
        <span className="flex items-center gap-2 text-white">
          <ShieldIcon /> {company.iso} Certified
        </span>
      </div>
    </div>
  )
}

const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
)
const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
)
export const ShieldIcon = ({ size = 13, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
)
