import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PageIntro, PlaceholderPanel } from '../components/PageBits'
import { Reveal, SpotlightCard } from '../components/Interactions'
import { SKILL_GROUPS } from '../data/portfolioData'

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
        title="My tools for"
        accent="making things."
        description="Categorized technologies and engineering areas. Update SKILL_GROUPS in src/data/portfolioData.js as your stack grows."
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

        <div className="skills-placeholder-grid">
          {filteredGroups.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <SpotlightCard className="skill-group">
                <div className="skill-group-head">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.subtitle}</p>
                <div className="skill-chips">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <PlaceholderPanel
          index="07"
          title="Certifications & learning"
          hint="Add verified course certificates, workshops, and learning milestones here."
        />
      </section>
    </>
  )
}
