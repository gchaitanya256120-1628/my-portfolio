import { SOCIAL_LINKS } from '../data/portfolioData'
import { SocialIcon } from './Icons'

export default function SocialLinks({ variant = 'compact' }) {
  return (
    <ul
      className={`social-list social-list--${variant}`}
      aria-label="Developer and professional profiles"
    >
      {SOCIAL_LINKS.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label={`${item.label} profile (opens in a new tab)`}
            title={item.label}
          >
            <SocialIcon id={item.id} size={18} />
            {variant === 'labeled' && <span>{item.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
