import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Compass, GraduationCap, School } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { JOURNEY_MILESTONES } from '../data/portfolioData'

const MILESTONE_ICONS = {
  intermediate: School,
  'btech-aiml': GraduationCap,
  'ongoing-learning': BookOpen,
  future: Compass,
}

export default function JourneyPage() {
  return (
    <div className="container">
      <SectionHeader
        eyebrow="My Journey"
        titlePrefix="Learning, Growing,"
        titleAccent="Evolving"
        subtitle="A grounded timeline of my educational background, ongoing technical practice, and future learning path."
      />

      <div className="timeline" aria-label="Academic and learning timeline">
        {JOURNEY_MILESTONES.map((milestone) => {
          const isUpcoming = milestone.status === 'upcoming'
          const IconComponent = MILESTONE_ICONS[milestone.id] ?? Compass

          return (
            <article key={milestone.id} className="timeline-item">
              <div
                className={`timeline-node ${isUpcoming ? 'timeline-node--upcoming' : ''}`}
                aria-hidden="true"
              >
                <span className="timeline-node__dot" />
              </div>

              <div
                className={`glass-card timeline-card ${isUpcoming ? 'timeline-card--upcoming' : ''}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <IconComponent size={17} color="#c084fc" aria-hidden="true" />
                  <span className="timeline-card__stage">{milestone.stage}</span>
                </div>

                <h2 className="timeline-card__title">{milestone.title}</h2>
                <div className="timeline-card__institution">{milestone.institution}</div>
                <p className="timeline-card__desc">{milestone.description}</p>

                <div className="timeline-tags">
                  {milestone.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div style={{ marginTop: 42 }}>
        <Link to="/contact" className="btn btn-primary">
          <span>Connect With Me</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
