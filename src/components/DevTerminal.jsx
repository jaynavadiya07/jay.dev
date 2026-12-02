import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Terminal as TerminalIcon } from 'lucide-react'
import { PROJECTS_DATA, SITE_CONFIG, SKILL_GROUPS } from '../data/portfolioData'

const QUICK_COMMANDS = ['whoami', 'ls projects', 'skills', 'status', 'help']

export default function DevTerminal() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    {
      cmd: 'status',
      lines: [
        `OWNER: ${SITE_CONFIG.owner} (${SITE_CONFIG.brand})`,
        `STATE: ${SITE_CONFIG.availabilityText}`,
        `HINT: Type "help" or click a command chip below.`,
      ],
    },
  ])

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    let lines = []
    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  whoami        — owner & portfolio identity',
        '  ls projects   — list the 6 project slots',
        '  skills        — list skill categories',
        '  status        — availability & deployment target',
        '  open <page>   — go to about, projects, skills, resume, contact',
        '  clear         — clear terminal output',
      ]
    } else if (cmd === 'whoami') {
      lines = [
        `${SITE_CONFIG.owner} — B.Tech 2nd Year CSE Student @ CHARUSAT`,
        `Brand: ${SITE_CONFIG.brand} | Domain: ${SITE_CONFIG.domain}`,
      ]
    } else if (cmd === 'ls projects') {
      lines = PROJECTS_DATA.map((p) => `${p.number}  ${p.slug.padEnd(10, ' ')}  [${p.category}]  ${p.title}`)
    } else if (cmd === 'skills') {
      lines = SKILL_GROUPS.map((g) => `${g.number} ${g.title}: ${g.skills.join(', ')}`)
    } else if (cmd === 'status') {
      lines = [
        `STATUS: ${SITE_CONFIG.availabilityText}`,
        `RESUME: ${SITE_CONFIG.resumeAvailable ? 'PDF Ready' : 'Placeholder (awaiting PDF upload)'}`,
        `DOMAIN: ${SITE_CONFIG.domain}`,
      ]
    } else if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim()
      const valid = ['about', 'projects', 'skills', 'resume', 'contact']
      if (target === 'home') {
        navigate('/')
        lines = ['Navigating to / ...']
      } else if (valid.includes(target)) {
        navigate(`/${target}`)
        lines = [`Navigating to /${target} ...`]
      } else {
        lines = [`Unknown route "${target}". Try: ${valid.join(', ')}`]
      }
    } else {
      lines = [`Command not found: "${cmd}". Type "help" for available commands.`]
    }

    setHistory((prev) => [...prev.slice(-4), { cmd: rawCmd.trim(), lines }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    executeCommand(input)
    setInput('')
  }

  return (
    <div className="dev-terminal" aria-label="Interactive developer terminal">
      <div className="dev-terminal-bar">
        <div className="dev-terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="dev-terminal-title">
          <TerminalIcon size={12} aria-hidden="true" /> jay@jaynavadiya.com:~
        </span>
      </div>

      <div className="dev-terminal-chips" role="group" aria-label="Quick terminal commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-chip"
            onClick={() => executeCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>

      <div className="dev-terminal-output" aria-live="polite">
        {history.length === 0 ? (
          <div className="terminal-muted">Terminal cleared. Click a chip or type &ldquo;help&rdquo;.</div>
        ) : (
          history.map((entry, idx) => (
            <div className="terminal-block" key={`${entry.cmd}-${idx}`}>
              <div className="terminal-cmd">
                <span>$</span> {entry.cmd}
              </div>
              {entry.lines.map((line, i) => (
                <div className="terminal-line" key={i}>
                  {line}
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      <form className="dev-terminal-form" onSubmit={handleSubmit}>
        <label htmlFor="dev-terminal-input" className="visually-hidden">
          Enter terminal command
        </label>
        <span aria-hidden="true">$</span>
        <input
          id="dev-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type "help" or "open projects"...'
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
