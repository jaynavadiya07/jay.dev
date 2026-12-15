import { useMemo, useState } from 'react'
import {
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Palette,
  Search,
  Server,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react'
import { PageIntro } from '../components/PageBits'
import { Reveal, SpotlightCard } from '../components/Interactions'
import { SKILL_GROUPS } from '../data/portfolioData'

const GROUP_ICONS = {
  'programming-languages': Terminal,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
}

const SKILL_ICONS = {
  C: Cpu,
  'C++': Cpu,
  Java: Code2,
  JavaScript: Braces,
  Python: Terminal,
  HTML5: FileCode2,
  CSS3: Palette,
  'Tailwind CSS': Layers,
  'Node.js': Server,
  'Express.js': Globe,
  FastAPI: Zap,
  PHP: Code2,
  PostgreSQL: Database,
  Supabase: Database,
  Git: GitBranch,
  GitHub: GitBranch,
  Vite: Zap,
  Vercel: Cloud,
  FastMCP: Sparkles,
}

export default function Skills() {
  const [query, setQuery] = useState('')

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SKILL_GROUPS
    return SKILL_GROUPS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.subtitle.toLowerCase().includes(q) ||
        g.skills.some((s) => s.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <>
      <PageIntro
        number="04"
        label="SKILLS / TOOLKIT"
        title="Technologies"
        accent="I work with."
        description="Core programming languages, web technologies, databases, and developer tools I use across academic and full-stack projects."
      />

      <section className="section-wrap content-section">
        <div className="projects-toolbar" style={{ marginBottom: 28 }}>
          <search className="search-box">
            <Search size={15} aria-hidden="true" />
            <label htmlFor="skills-search" className="visually-hidden">
              Filter skills
            </label>
            <input
              id="skills-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills or categories..."
            />
          </search>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="empty-state">
            <p>No technologies match &ldquo;{query}&rdquo;.</p>
            <button type="button" className="button button-primary" onClick={() => setQuery('')}>
              Reset search
            </button>
          </div>
        ) : (
          <div className="skills-placeholder-grid">
            {filteredGroups.map((group, idx) => {
              const GroupIcon = GROUP_ICONS[group.id] || Code2
              return (
                <Reveal key={group.id} delay={idx * 0.04}>
                  <SpotlightCard className="skill-group">
                    <div className="skill-group-head">
                      <span>{group.number}</span>
                      <GroupIcon size={16} className="skill-group-icon" aria-hidden="true" />
                      <h3>{group.title}</h3>
                    </div>
                    <p>{group.subtitle}</p>
                    <div className="skill-chips">
                      {group.skills.map((skill) => {
                        const SkillIcon = SKILL_ICONS[skill] || Code2
                        return (
                          <span key={skill} className="skill-chip">
                            <SkillIcon size={13} aria-hidden="true" />
                            {skill}
                          </span>
                        )
                      })}
                    </div>
                  </SpotlightCard>
                </Reveal>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
