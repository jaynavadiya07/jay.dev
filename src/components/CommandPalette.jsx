import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Command, Copy, Check, FolderGit2, Home, Mail, Moon, Search, Sun, Terminal, User, Cpu, FileText, Volume2 } from 'lucide-react'
import { PROJECTS_DATA, SITE_CONFIG } from '../data/portfolioData'

export default function CommandPalette({ open, onClose, theme, onToggleTheme, soundOn, onToggleSound }) {
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const items = useMemo(() => {
    const pages = [
      { id: 'nav-home', group: 'Navigation', label: 'Home', hint: '/', icon: Home, action: () => navigate('/') },
      { id: 'nav-about', group: 'Navigation', label: 'About', hint: '/about', icon: User, action: () => navigate('/about') },
      { id: 'nav-projects', group: 'Navigation', label: 'Projects', hint: '/projects', icon: FolderGit2, action: () => navigate('/projects') },
      { id: 'nav-skills', group: 'Navigation', label: 'Skills', hint: '/skills', icon: Cpu, action: () => navigate('/skills') },
      { id: 'nav-resume', group: 'Navigation', label: 'Resume', hint: '/resume', icon: FileText, action: () => navigate('/resume') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: '/contact', icon: Mail, action: () => navigate('/contact') },
    ]
    const projects = PROJECTS_DATA.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Project Slots',
      label: `${p.number} — ${p.title}`,
      hint: `/projects/${p.slug}`,
      icon: Terminal,
      action: () => navigate(`/projects/${p.slug}`),
    }))
    const actions = [
      {
        id: 'act-theme',
        group: 'Preferences',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        hint: `theme: ${theme}`,
        icon: theme === 'dark' ? Sun : Moon,
        action: () => onToggleTheme?.(),
      },
      {
        id: 'act-sound',
        group: 'Preferences',
        label: soundOn ? 'Mute Instrumental Sound' : 'Play Instrumental Sound',
        hint: soundOn ? 'playing' : 'muted',
        icon: Volume2,
        action: () => onToggleSound?.(),
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'github.com/jaynavadiya07',
        icon: ArrowUpRight,
        action: () => window.open(SITE_CONFIG.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/jay-navadiya',
        icon: ArrowUpRight,
        action: () => window.open(SITE_CONFIG.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-copy-url',
        group: 'Quick Actions',
        label: copied ? 'Copied portfolio URL!' : 'Copy Portfolio URL',
        hint: SITE_CONFIG.domain,
        icon: copied ? Check : Copy,
        keepOpen: true,
        action: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.domain)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        },
      },
    ]
    return [...pages, ...projects, ...actions]
  }, [navigate, copied, theme, onToggleTheme, soundOn, onToggleSound])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      setQuery('')
      setSelectedIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const runItem = (item) => {
    if (!item) return
    item.action()
    if (!item.keepOpen) onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runItem(filtered[selectedIndex])
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="cmd-dialog"
      aria-labelledby="cmd-palette-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      <div className="cmd-shell" onKeyDown={handleKeyDown}>
        <div className="cmd-header">
          <Search size={16} aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="visually-hidden" id="cmd-palette-title">
            Command palette search
          </label>
          <input
            ref={inputRef}
            id="cmd-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, project, or action..."
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="cmd-esc" onClick={onClose} aria-label="Close command palette">
            ESC
          </button>
        </div>

        <div className="cmd-list" role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const active = idx === selectedIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`cmd-item ${active ? 'cmd-item-active' : ''}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => runItem(item)}
                >
                  <span className="cmd-item-left">
                    <Icon size={15} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  <span className="cmd-item-meta">
                    <small>{item.group}</small>
                    <code>{item.hint}</code>
                  </span>
                </button>
              )
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <Command size={12} aria-hidden="true" /> JAY.DEV // NAVIGATION
          </span>
          <span>↑↓ Navigate · ↵ Select · ESC Close</span>
        </div>
      </div>
    </dialog>
  )
}
