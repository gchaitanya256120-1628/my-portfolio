import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Cpu, GraduationCap, School, Sparkles } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { ABOUT_DATA, PROFILE } from '../data/portfolioData'

const HIGHLIGHT_ICONS = {
  graduation: GraduationCap,
  school: School,
  cpu: Cpu,
  book: BookOpen,
}

export default function AboutPage() {
  return (
    <div className="container">
      <div className="about-split">
        <div className="about-editorial">
          <SectionHeader
            eyebrow={ABOUT_DATA.eyebrow}
            titlePrefix={ABOUT_DATA.headlinePrefix}
            titleAccent={ABOUT_DATA.headlineAccent}
          />

          <div className="about-prose">
            {ABOUT_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="about-actions">
            <Link to="/skills" className="btn btn-primary">
              <span>Explore My Skills</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/journey" className="btn btn-glass">
              <span>View Academic Journey</span>
            </Link>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-prism-frame">
            <div className="about-prism-orb" aria-hidden="true">
              <Sparkles size={36} color="#d8b4fe" />
            </div>

            <div className="about-prism-meta">
              <span className="eyebrow-pill" style={{ alignSelf: 'flex-start' }}>
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>AIML Undergraduate</span>
              </span>
              <div className="about-prism-name">{PROFILE.fullName}</div>
              <div className="about-prism-role">
                B.Tech 2nd Year · Artificial Intelligence &amp; Machine Learning
              </div>
              <p className="about-prism-quote">
                Curiosity · Books · Code · Practical Solutions
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="about-highlights-grid" aria-label="Personal background highlights">
        {ABOUT_DATA.highlights.map((item) => {
          const IconComponent = HIGHLIGHT_ICONS[item.icon] ?? Cpu
          return (
            <article key={item.label} className="glass-card about-highlight-card">
              <div className="icon-badge" aria-hidden="true">
                <IconComponent size={22} />
              </div>
              <div>
                <div className="about-highlight-card__label">{item.label}</div>
                <h2 className="about-highlight-card__value">{item.value}</h2>
                <p className="about-highlight-card__sub">{item.subtext}</p>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
