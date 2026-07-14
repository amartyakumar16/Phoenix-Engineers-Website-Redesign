import { useEffect, useState } from 'react'
import ProjectsHero from '../components/projectsPage/ProjectsHero.jsx'
import FieldTestimonials from '../components/projectsPage/FieldTestimonials.jsx'
import ProjectCard from '../components/ui/ProjectCard.jsx'
import CTABand from '../components/ui/CTABand.jsx'
import { projects } from '../data/projects.js'

const industries = ['All', ...new Set(projects.map((p) => p.industry))]

/** Case studies with industry filter — PRD §3 / §6.4. */
export default function Projects() {
  const [filter, setFilter] = useState('All')
  useEffect(() => { document.title = 'Projects — Phoenix Engineers' }, [])
  const shown = filter === 'All' ? projects : projects.filter((p) => p.industry === filter)

  return (
    <>
      <ProjectsHero />
      <section className="bg-cream px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by industry">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                aria-pressed={filter === ind}
                onClick={() => setFilter(ind)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === ind ? 'border-ember bg-ember text-white' : 'border-tan bg-white text-warmgrey hover:border-ember hover:text-ember'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
      <FieldTestimonials />
      <CTABand />
    </>
  )
}
