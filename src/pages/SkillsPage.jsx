import { useMemo, useState } from 'react'
import { usePortfolio } from '@/context/PortfolioContext'

export default function SkillsPage() {
  const { data } = usePortfolio()
  const categories = Object.keys(data.skillsByCategory)
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const activeSkills = useMemo(
    () => data.skillsByCategory[activeCategory] || [],
    [activeCategory, data.skillsByCategory]
  )

  return (
    <main className="section page-pad page-hero page-skills">
      <div className="container">
        <h1>Skills & Technologies</h1>
        <p className="lead">
          Mastering modern tools to build exceptional digital experiences.
        </p>

        <div className="tab-row">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'tab-btn tab-active' : 'tab-btn'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skill-list">
          {activeSkills.map((skill) => (
            <div className="skill-item" key={skill.name}>
              <div className="skill-head">
                <span>{skill.name}</span>
                <strong>{skill.level}%</strong>
              </div>
              <div className="skill-track">
                <div className="skill-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
