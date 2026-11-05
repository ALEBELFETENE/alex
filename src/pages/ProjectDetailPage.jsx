import { Link, useParams } from 'react-router-dom'
import { usePortfolio } from '@/context/PortfolioContext'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const { data } = usePortfolio()
  const project = data.projects.find((item) => String(item.id) === id)

  if (!project) {
    return (
      <main className="section page-pad page-hero page-projects">
        <div className="container">
          <h1>Project not found</h1>
          <Link to="/projects" className="btn btn-primary">
            Back to Projects
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="section page-pad page-hero page-projects">
      <div className="container">
        <Link to="/projects" className="btn btn-secondary">
          Back to Projects
        </Link>
        <h1>{project.title}</h1>
        <p className="lead">{project.subtitle}</p>

        <img src={project.image} alt={project.title} className="detail-image" />

        {Array.isArray(project.screenshots) && project.screenshots.length > 0 && (
          <section>
            <h2>Project Screenshots</h2>
            <div className="detail-screenshot-grid">
              {project.screenshots.map((shot, index) => (
                <img
                  key={`${project.id}_screenshot_${index}`}
                  src={shot}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="detail-screenshot-image"
                />
              ))}
            </div>
          </section>
        )}

        <div className="detail-grid">
          <section>
            <h2>Problem</h2>
            <p>{project.problem}</p>

            <h2>My Role</h2>
            <p>{project.role}</p>

            <h2>About the Project</h2>
            <p>{project.fullDescription}</p>

            <h2>Architecture</h2>
            <div className="case-grid">
              <article className="case-card">
                <h3>Frontend</h3>
                <p>{project.architecture.frontend}</p>
              </article>
              <article className="case-card">
                <h3>Backend</h3>
                <p>{project.architecture.backend}</p>
              </article>
              <article className="case-card">
                <h3>Database</h3>
                <p>{project.architecture.database}</p>
              </article>
              <article className="case-card">
                <h3>Infrastructure</h3>
                <p>{project.architecture.infra}</p>
              </article>
            </div>

            <h2>Key Features</h2>
            <ul className="detail-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <h2>Technologies</h2>
            <div className="chip-grid">
              {project.technologies.map((tech) => (
                <div className="chip" key={tech}>
                  {tech}
                </div>
              ))}
            </div>

            <h2>Outcomes</h2>
            <div className="outcome-grid">
              {project.outcomes.map((outcome) => (
                <article className="outcome-card" key={outcome.metric}>
                  <p className="card-tag">{outcome.metric}</p>
                  <h3>{outcome.value}</h3>
                  <p>{outcome.detail}</p>
                </article>
              ))}
            </div>

            <h2>Trade-off</h2>
            <p>{project.tradeOff}</p>

            <h2>Engineering Quality</h2>
            <div className="case-grid">
              <article className="case-card">
                <h3>Testing</h3>
                <p>{project.quality.testing}</p>
              </article>
              <article className="case-card">
                <h3>Security</h3>
                <p>{project.quality.security}</p>
              </article>
              <article className="case-card">
                <h3>Performance</h3>
                <p>{project.quality.performance}</p>
              </article>
              <article className="case-card">
                <h3>Observability</h3>
                <p>{project.quality.observability}</p>
              </article>
              <article className="case-card">
                <h3>CI/CD</h3>
                <p>{project.quality.cicd}</p>
              </article>
            </div>
          </section>

          <aside className="detail-side">
            <h3>Project Information</h3>
            <p>
              <strong>Category:</strong> {project.category}
            </p>
            <p>
              <strong>Timeline:</strong> {project.timeline}
            </p>
            <p>
              <strong>Status:</strong> {project.status}
            </p>
            <div className="detail-actions">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                View Code
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
