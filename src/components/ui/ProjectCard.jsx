/** Project / case-study card — image, client, one-line result — PRD §7. */
export default function ProjectCard({ project }) {
  return (
    <article className="group flex w-[300px] flex-none flex-col overflow-hidden rounded-xl border border-tan bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ember/40 hover:shadow-[0_28px_56px_-28px_rgba(23,21,15,0.5)] md:w-auto md:flex-1">
      <div className="relative h-44 overflow-hidden bg-tan">
        <img
          src={project.image}
          alt={`${project.client} installation`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded bg-graphite/85 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-graphite">{project.client}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-warmgrey">{project.result}</p>
        <span className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-warmgrey">
          {project.industry}
        </span>
      </div>
    </article>
  )
}
