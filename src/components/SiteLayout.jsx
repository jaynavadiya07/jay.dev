import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Command,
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
import CommandPalette from './CommandPalette'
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
  const [cmdOpen, setCmdOpen] = useState(false)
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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      } else if (e.key === 'Escape' && open) {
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
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            J<span>.</span>
          </span>
          <span>JAY NAVADIYA</span>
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

            <button
              type="button"
              className="cmd-trigger"
              onClick={() => {
                setOpen(false)
                setCmdOpen(true)
              }}
              aria-label="Open command palette"
            >
              <Command size={13} aria-hidden="true" />
              <span>K</span>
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
            className="cmd-trigger mobile-cmd-trigger"
            onClick={() => setCmdOpen(true)}
            aria-label="Open command palette"
          >
            <Command size={14} aria-hidden="true" />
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
        <Link className="brand" to="/">
          <span className="brand-mark">
            J<span>.</span>
          </span>
          <span>JAY NAVADIYA</span>
        </Link>
        <div className="footer-nav" aria-label="Footer navigation">
          {links.map(([label, path]) => (
            <Link key={path} to={path}>
              {label}
            </Link>
          ))}
        </div>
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

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        soundOn={soundOn}
        onToggleSound={toggleSound}
      />
    </div>
  )
}
