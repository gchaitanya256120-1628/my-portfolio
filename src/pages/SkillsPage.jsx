import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TechIcon } from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { SKILL_GROUPS } from '../data/portfolioData'

export default function SkillsPage() {
  return (
    <div className="container">
      <SectionHeader
        eyebrow="Technical Skills"
        titlePrefix="Foundations I"
        titleAccent="Build With"
        subtitle="An honest overview of the programming languages, web technologies, and database tools I use and am actively learning."
      />

      <div className="skills-groups">
        {SKILL_GROUPS.map((group) => (
          <section key={group.category} aria-labelledby={`skill-group-${group.category}`}>
            <div className="skills-group__head">
              <h2 id={`skill-group-${group.category}`} className="skills-group__title">
                {group.category}
              </h2>
              <span className="skills-group__status">{group.status}</span>
            </div>

            <div className="skills-grid">
              {group.items.map((skill) => (
                <article key={skill.id} className="glass-card skill-card">
                  <div className="skill-card__top">
                    <div className="skill-card__identity">
                      <div className="skill-card__icon-wrap">
                        <TechIcon id={skill.id} size={28} />
                      </div>
                      <div>
                        <h3 className="skill-card__name">{skill.name}</h3>
                        <div className="skill-card__role">{skill.role}</div>
                      </div>
                    </div>

                    {skill.isLearning && (
                      <span className="skill-card__learning-badge">Learning</span>
                    )}
                  </div>

                  <p className="skill-card__summary">{skill.summary}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div style={{ marginTop: 44 }}>
        <Link to="/journey" className="btn btn-glass">
          <span>See My Academic Journey</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
