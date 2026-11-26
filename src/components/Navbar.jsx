import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'
import { BrandLogoMark } from './Icons'

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const closeButtonRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!drawerOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [drawerOpen])

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
      <div className="container site-nav__inner">
        <Link to="/" className="brand-link" aria-label={`${PROFILE.fullName} — Home`}>
          <BrandLogoMark size={30} />
          <span className="brand-wordmark">{PROFILE.brandName}</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link--active' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-link__indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="nav-cta">
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav-menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => {
            setDrawerOpen(false)
            menuButtonRef.current?.focus()
          }}
        >
          <aside
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-drawer__head">
              <Link
                to="/"
                className="brand-link"
                onClick={() => setDrawerOpen(false)}
              >
                <BrandLogoMark size={28} />
                <span className="brand-wordmark">{PROFILE.brandName}</span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                className="nav-menu-btn"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false)
                  menuButtonRef.current?.focus()
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-drawer__links" aria-label="Mobile links">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                  }
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mobile-drawer__footer">
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => setDrawerOpen(false)}
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
