import { Link } from 'react-router-dom'
import ProjectCard from '../ui/ProjectCard.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { projects } from '../../data/projects.js'

/** Horizontal project scroll — PRD §5.12 (swipeable on mobile — §9). */
export default function ProjectsPreview() {
  return (
    <section className="border-t border-tan bg-cream px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Projects" title="Proof, installed." />
          <Link to="/projects" className="group mb-1 inline-flex items-center gap-1.5 font-semibold text-ember transition-colors hover:text-[#C93518]">
            All projects <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="mt-11 flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
