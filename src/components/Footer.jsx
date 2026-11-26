import { Link } from 'react-router-dom'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'
import { BrandLogoMark } from './Icons'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="brand-link">
            <BrandLogoMark size={26} />
            <span className="brand-wordmark">{PROFILE.brandName}</span>
          </Link>
          <p className="site-footer__tagline">
            Code · Learn · Build · Grow
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.path} to={item.path} className="site-footer__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <SocialLinks variant="compact" />
      </div>

      <div className="container site-footer__bottom">
        <span>{PROFILE.fullName} · B.Tech AIML Student</span>
        <a href={PROFILE.mailto} className="site-footer__email">
          {PROFILE.email}
        </a>
      </div>
    </footer>
  )
}
