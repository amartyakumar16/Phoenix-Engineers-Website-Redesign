/** Continuous auto-scroll, pauses on hover/focus — PRD §7/§8. */
export default function LogoMarquee({ items }) {
  const Row = ({ hidden = false }) => (
    <div aria-hidden={hidden} className="flex items-center gap-12 pr-12">
      {items.map((name) => (
        <span key={`${hidden}-${name}`} className="flex items-center gap-12">
          <span className="whitespace-nowrap font-display text-[19px] font-semibold tracking-[0.06em] text-warmgrey">
            {name}
          </span>
          <span className="h-[5px] w-[5px] flex-none rounded-full bg-[#C9C2B0]" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="group relative flex-1 overflow-hidden">
      <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-cream to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-cream to-transparent" />
    </div>
  )
}
