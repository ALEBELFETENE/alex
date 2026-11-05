import { usePortfolio } from '@/context/PortfolioContext'
import aboutImage from '@/assets/ac.png'

const stats = [
  { value: '3+', label: 'Product projects' },
  { value: '2+', label: 'Years building' },
  { value: '85%', label: 'Satisfaction' },
  { value: '4', label: 'Core stacks' }
]

export default function AboutPage() {
  const { data } = usePortfolio()

  return (
    <main className="section page-pad page-hero page-about">
      <div className="container">
        <h1>About Me</h1>
        <p className="lead">
          Passionate developer crafting digital experiences that make a difference.
        </p>

        <div className="about-layout">
          <img src={aboutImage} alt="Alebel profile" className="about-photo" />
          <div className="text-stack">
            {data.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="chip-grid stat-grid">
          {stats.map((stat) => (
            <div className="chip" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
