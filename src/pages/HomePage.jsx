import { Link } from 'react-router-dom'
import { usePortfolio } from '@/context/PortfolioContext'
import heroImage from '@/assets/971.jpg'

export default function HomePage() {
  const { data } = usePortfolio()
  const topSkills = Object.values(data.skillsByCategory).flat().slice(0, 6)

  return (
    <main>
      <section className="hero section page-hero page-home">
        <div className="container hero-grid">
          <div className="reveal reveal-up" style={{ '--delay': '80ms' }}>
            <p className="eyebrow">Senior software engineer</p>
            <h1>{data.portfolioPositioning.headline}</h1>
            <p className="lead">{data.portfolioPositioning.subheadline}</p>
            <div className="hero-meta" aria-label="Core engineering focus">
              <span>Frontend</span>
              <span>Backend</span>
              <span>Product</span>
            </div>
            <div className="hero-focus-list" aria-label="Value proposition">
              <span>Product thinking</span>
              <span>Engineering craft</span>
              <span>Reliable delivery</span>
            </div>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Let&apos;s talk
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                See my work
              </Link>
            </div>
          </div>

          <div className="hero-card reveal reveal-up" style={{ '--delay': '180ms' }}>
            <img src={heroImage} alt="Alebel Fetene" className="hero-image" />
            <div className="stat-strip">
              <div>
                <strong>3+</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>2+</strong>
                <span>Years Exp</span>
              </div>
              <div>
                <strong>85%</strong>
                <span>Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reveal reveal-up" style={{ '--delay': '210ms' }}>
          <h2>How I Build Real Products</h2>
          <div className="proof-grid">
            {data.fullstackProof.map((item) => (
              <article className="proof-card" key={item.title}>
                <h3>{item.title}</h3>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reveal reveal-up" style={{ '--delay': '240ms' }}>
          <h2>About Me</h2>
          <div className="text-stack">
            {data.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reveal reveal-up" style={{ '--delay': '300ms' }}>
          <h2>Core Skills</h2>
          <div className="chip-grid">
            {topSkills.map((skill) => (
              <div className="chip chip-pop" key={skill.name}>
                <span>{skill.name}</span>
                <strong>{skill.level}%</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="card-grid">
            {data.projects.map((project, index) => (
              <article
                className="card reveal reveal-up"
                style={{ '--delay': `${340 + index * 80}ms` }}
                key={project.id}
              >
                <img src={project.image} alt={project.title} className="card-image" />
                <div className="card-body">
                  <p className="card-tag">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <Link className="text-link" to={`/projects/${project.id}`}>
                    Read Case Study
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
