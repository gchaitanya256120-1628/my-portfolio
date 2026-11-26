import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { SocialIcon } from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: mailto link remains available directly
    }
  }

  return (
    <div className="container">
      <div className="contact-grid">
        <div className="contact-left">
          <SectionHeader
            eyebrow="Contact"
            titlePrefix="Let's"
            titleAccent="Connect"
            subtitle="Have a question, learning discussion, or just want to say hello? Feel free to reach out via email or connect on any of my developer profiles."
          />

          <div className="contact-cta-row">
            <a href={PROFILE.mailto} className="btn btn-primary">
              <Mail size={17} aria-hidden="true" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              className="btn btn-glass"
              onClick={handleCopyEmail}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={17} color="#86efac" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy size={17} aria-hidden="true" />
                  <span>Copy {PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="glass-card contact-visual-card">
            <div className="contact-envelope-orb" aria-hidden="true">
              <div className="contact-envelope-ring" />
              <Mail size={38} />
            </div>
            <h2 style={{ fontSize: '1.15rem' }}>{PROFILE.fullName}</h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: 340 }}>
              B.Tech 2nd Year · AI &amp; Machine Learning student at Sasi Institute of Technology and Engineering, Tadepalligudem.
            </p>
          </div>
        </div>

        <div className="contact-cards-list" aria-label="Direct contact and social profiles">
          <a href={PROFILE.mailto} className="glass-card contact-channel-card">
            <div className="contact-channel-card__left">
              <div className="icon-badge" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="contact-channel-card__title">Email</div>
                <div className="contact-channel-card__meta">{PROFILE.email}</div>
                <div className="contact-channel-card__desc">Direct mailto message</div>
              </div>
            </div>
            <ArrowUpRight className="contact-channel-card__arrow" size={19} aria-hidden="true" />
          </a>

          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card contact-channel-card"
              aria-label={`${item.label} — ${item.handle} (opens in a new tab)`}
            >
              <div className="contact-channel-card__left">
                <div className="icon-badge" aria-hidden="true">
                  <SocialIcon id={item.id} size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-channel-card__title">{item.label}</div>
                  <div className="contact-channel-card__meta">@{item.handle}</div>
                  <div className="contact-channel-card__desc">{item.description}</div>
                </div>
              </div>
              <ArrowUpRight className="contact-channel-card__arrow" size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
