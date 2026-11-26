import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import { HOME_FOCUS_AREAS, PROFILE } from '../data/portfolioData'

const HeroScene3D = lazy(() => import('../components/HeroScene3D'))

export default function HomePage() {
  const scrollToOverview = () => {
    const el = document.getElementById('focus-overview')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="container">
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow-pill">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{PROFILE.roleBadge}</span>
            </div>

            <div className="hero-name-kicker">{PROFILE.fullName}</div>

            <h1 className="hero-title">
              {PROFILE.heroHeadlinePrefix}{' '}
              <span className="gradient-text">{PROFILE.heroHeadlineAccent}</span>{' '}
              {PROFILE.heroHeadlineSuffix}
            </h1>

            <p className="hero-description">{PROFILE.heroSupportingText}</p>

            <p className="hero-edu-line">
              Sasi Institute of Technology and Engineering, Tadepalligudem
            </p>

            <div className="hero-actions">
              <Link to="/about" className="btn btn-primary">
                <span>About Me</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-glass">
                <Mail size={17} aria-hidden="true" />
                <span>Get In Touch</span>
              </Link>
            </div>

            <div className="hero-socials">
              <SocialLinks variant="compact" />
            </div>

            <button
              type="button"
              className="hero-scroll-btn"
              onClick={scrollToOverview}
            >
              <span className="hero-scroll-mouse" aria-hidden="true">
                <span className="hero-scroll-wheel" />
              </span>
              <span>Scroll to explore</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-visual-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense
              fallback={
                <div className="hero-3d-stage" aria-busy="true" aria-label="Loading 3D visual">
                  <div className="hero-3d-stage__glow" aria-hidden="true" />
                </div>
              }
            >
              <HeroScene3D />
            </Suspense>
          </motion.div>
        </div>
      </section>

      <section id="focus-overview" className="home-overview" aria-labelledby="overview-heading">
        <div className="home-overview__top">
          <div>
            <div className="eyebrow-pill">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Current Focus</span>
            </div>
            <h2 id="overview-heading" className="home-overview__heading">
              Learning with <span className="gradient-text">clarity &amp; curiosity</span>
            </h2>
          </div>

          <Link to="/skills" className="btn btn-glass">
            <span>Explore Skills</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="focus-grid">
          {HOME_FOCUS_AREAS.map((area) => (
            <article key={area.title} className="glass-card focus-card">
              <span className="focus-card__tag">{area.tag}</span>
              <h3 className="focus-card__title">{area.title}</h3>
              <p className="focus-card__desc">{area.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
