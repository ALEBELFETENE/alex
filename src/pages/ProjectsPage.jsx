import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '@/context/PortfolioContext'

const filters = ['All', 'Fullstack', 'Frontend', 'Backend']

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const { data } = usePortfolio()

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return data.projects
    return data.projects.filter((project) => project.category === filter)
  }, [data.projects, filter])

  return (
    <main className="section page-pad page-hero page-projects">
      <div className="container reveal reveal-up" style={{ '--delay': '80ms' }}>
        <h1>Featured Projects</h1>
        <p className="lead">
          Selected work focused on product clarity, delivery speed, and measurable business impact.
        </p>

        <div className="tab-row">
          {filters.map((item) => (
            <button
              key={item}
              className={item === filter ? 'tab-btn tab-active' : 'tab-btn'}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="card-grid">
          {visibleProjects.map((project, index) => (
            <article
              className="card project-card reveal reveal-up"
              style={{ '--delay': `${180 + index * 70}ms` }}
              key={project.id}
            >
              <img src={project.image} alt={project.title} className="card-image" />
              <div className="card-body">
                <div className="project-card-topline">
                  <p className="card-tag">{project.category}</p>
                  <span>{project.timeline}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-card-summary">{project.description}</p>

                <div className="project-result-pill">
                  {project.outcomes?.[0]?.value ?? 'Impact'}
                </div>

                <div className="chip-grid">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <div className="chip" key={tech}>
                      {tech}
                    </div>
                  ))}
                </div>
                <Link className="text-link" to={`/projects/${project.id}`}>
                  View case study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
