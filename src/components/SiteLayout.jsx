import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { CustomCursor, ScrollProgress } from './Interactions'
import { SITE_CONFIG } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

const links = [
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Skills', '/skills'],
  ['Resume', '/resume'],
  ['Contact', '/contact'],
]

export default function SiteLayout({ children }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('jaydev-theme') || 'dark'
  })
  const [soundOn, setSoundOn] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('jaydev-theme', theme)
  }, [theme])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
    soundEngine.playCardChime(2)
  }

  const toggleSound = () => {
    const active = soundEngine.toggle()
    setSoundOn(active)
  }

  const hasEmail = SITE_CONFIG.email && SITE_CONFIG.email !== 'ADD_YOUR_EMAIL'

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <ScrollProgress />

      <header className="header">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="JAY.DEV — Jay Navadiya Home">
          <span className="brand-emblem" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle className="brand-orbit" cx="20" cy="20" r="17.5" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" />
              <path
                className="brand-hex"
                d="M20 3.5L34.3 11.75V28.25L20 36.5L5.7 28.25V11.75L20 3.5Z"
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1.2"
              />
              <path
                className="brand-j"
                d="M22.5 11.5V23.2C22.5 26.2 20.5 28 17.6 28C15.4 28 13.8 26.8 13.2 25"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 11.5H25.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle className="brand-spark" cx="27.5" cy="26.5" r="2.6" fill="var(--gold)" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">
              JAY<span className="brand-dot">.</span>DEV
            </span>
            <span className="brand-sub">JAY NAVADIYA</span>
          </span>
        </Link>

        <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Primary">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}

          <div className="header-utilities">
            <button
              type="button"
              className={`util-btn ${soundOn ? 'is-sound-on' : ''}`}
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Mute instrumental ambient sound' : 'Play instrumental ambient sound'}
              title={soundOn ? 'Instrumental Sound: ON' : 'Instrumental Sound: OFF'}
            >
              {soundOn ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
              <span className="util-label">{soundOn ? 'SOUND ON' : 'SOUND'}</span>
            </button>

            <button
              type="button"
              className="util-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              <span className="util-label">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
            </button>
          </div>

          <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>

        <div className="mobile-header-actions">
          <button
            type="button"
            className={`util-btn ${soundOn ? 'is-sound-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute instrumental ambient sound' : 'Play instrumental ambient sound'}
          >
            {soundOn ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="util-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="main-content" className="page-main" tabIndex={-1}>
        {children}
      </main>

      <footer className="footer section-wrap">
        <Link className="brand" to="/" aria-label="JAY.DEV — Jay Navadiya Home">
          <span className="brand-text">
            <span className="brand-title">
              JAY<span className="brand-dot">.</span>DEV
            </span>
            <span className="brand-sub">JAY NAVADIYA</span>
          </span>
        </Link>
        <nav className="footer-nav" aria-label="Footer">
          {links.map(([label, path]) => (
            <Link key={path} to={path}>
              {label}
            </Link>
          ))}
        </nav>
        <span>© {Math.max(2026, new Date().getFullYear())} JAY NAVADIYA · JAY.DEV. ALL RIGHTS RESERVED.</span>
        <div className="footer-links">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={16} aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={16} aria-hidden="true" />
          </a>
          {hasEmail ? (
            <a href={`mailto:${SITE_CONFIG.email}`} aria-label="Email Jay Navadiya">
              <Mail size={16} aria-hidden="true" />
            </a>
          ) : (
            <Link to="/contact" aria-label="Contact page">
              <Mail size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </footer>
    </div>
  )
}
