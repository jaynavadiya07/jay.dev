import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu, GraduationCap, Layers, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro, Eyebrow, CTA } from '../components/PageBits'
import { Reveal, ScrollDivider, ScrollParallax, ScrollTicker, SpotlightCard } from '../components/Interactions'
import { ABOUT_DATA, EXPERIENCE_AND_ACHIEVEMENTS, SITE_CONFIG } from '../data/portfolioData'

const ABOUT_TICKER = [
  'JAY NAVADIYA',
  'CHARUSAT CSE',
  'FULL-STACK ENGINEERING',
  'AI APPLICATIONS',
  'EMBEDDED SYSTEMS',
  'JAY.DEV',
]

const MODE_ICONS = {
  fullstack: Layers,
  ai: Sparkles,
  systems: Cpu,
  craft: Code2,
}

export default function About() {
  const [activePillar, setActivePillar] = useState(ABOUT_DATA.pillars[0].id)
  const [activeMode, setActiveMode] = useState(ABOUT_DATA.focusModes[0].id)

  const currentPillar = ABOUT_DATA.pillars.find((p) => p.id === activePillar) || ABOUT_DATA.pillars[0]
  const currentMode = ABOUT_DATA.focusModes.find((m) => m.id === activeMode) || ABOUT_DATA.focusModes[0]

  return (
    <>
      <PageIntro
        number="01"
        label="ABOUT ME"
        title={ABOUT_DATA.introTitle}
        accent={ABOUT_DATA.introAccent}
        description={ABOUT_DATA.introDescription}
      />

      <ScrollTicker items={ABOUT_TICKER} />

      <section className="section-wrap content-section" style={{ paddingTop: 56 }}>
        <div className="about-feature">
          <ScrollParallax offset={24}>
            <Reveal>
              <SpotlightCard className="about-dossier-card">
                <div className="dossier-top">
                  <span className="dossier-badge">
                    <GraduationCap size={14} aria-hidden="true" />
                    CHARUSAT · B.TECH CSE
                  </span>
                  <span className="dossier-year">2ND YEAR</span>
                </div>

                <div className="dossier-monogram" aria-hidden="true">
                  <div className="dossier-grid-lines" />
                  <span className="dossier-letters">
                    JN<span>.</span>
                  </span>
                  <small>CHANGA, GUJARAT · INDIA</small>
                </div>

                <div className="dossier-tracks">
                  <div>
                    <small>PRIMARY TRACK</small>
                    <strong>Full-Stack Engineering</strong>
                  </div>
                  <div>
                    <small>EXPLORING</small>
                    <strong>AI Applications</strong>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </ScrollParallax>

          <Reveal delay={0.1}>
            <div className="about-text">
              <Eyebrow number="A">MY STORY</Eyebrow>
              <h2>
                {ABOUT_DATA.storyHeading}
                <br />
                <em>{ABOUT_DATA.storyAccent}</em>
              </h2>
              {ABOUT_DATA.storyParagraphs.map((para, idx) => (
                <p className="muted" key={idx}>
                  {para}
                </p>
              ))}

              <div className="about-spec-card">
                <div>
                  <small>DEGREE</small>
                  <span>B.Tech · CSE (2nd Year)</span>
                </div>
                <div>
                  <small>UNIVERSITY</small>
                  <span>CHARUSAT, Changa</span>
                </div>
                <div>
                  <small>FOCUS</small>
                  <span>Full-Stack · AI Apps</span>
                </div>
                <div>
                  <small>STATUS</small>
                  <span className="spec-gold">{SITE_CONFIG.availabilityText}</span>
                </div>
              </div>

              <div style={{ marginTop: 26, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                <CTA to="/projects">Explore my projects</CTA>
                <Link className="under-link" to="/skills">
                  View my toolkit <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <ScrollDivider />

        <div className="about-focus-section">
          <div className="section-heading-row" style={{ marginBottom: 24 }}>
            <Eyebrow number="B">INTERACTIVE CSE FOCUS MATRIX</Eyebrow>
            <span className="focus-hint">SELECT A MODE</span>
          </div>

          <div className="about-focus-grid">
            <div className="about-focus-list" role="tablist" aria-label="Engineering focus modes">
              {ABOUT_DATA.focusModes.map((mode) => {
                const Icon = MODE_ICONS[mode.id] || Code2
                const selected = mode.id === activeMode
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`focus-mode-btn ${selected ? 'is-active' : ''}`}
                    onClick={() => setActiveMode(mode.id)}
                  >
                    <span className="focus-mode-code">{mode.code}</span>
                    <Icon size={16} aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                )
              })}
            </div>

            <SpotlightCard className="about-focus-panel" role="tabpanel">
              <motion.div
                key={currentMode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                <small>
                  {currentMode.code} / {currentMode.label.toUpperCase()}
                </small>
                <h3>{currentMode.headline}</h3>
                <p className="muted">{currentMode.summary}</p>
                <div className="project-tech-row" style={{ marginTop: 18 }}>
                  {currentMode.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </SpotlightCard>
          </div>
        </div>

        <ScrollDivider />

        <div className="about-journey-section">
          <div className="section-heading-row" style={{ marginBottom: 24 }}>
            <Eyebrow number="C">LEARNING &amp; DEVELOPMENT JOURNEY</Eyebrow>
            <span className="focus-hint">YEAR 01 → NOW</span>
          </div>

          <div className="about-journey-grid">
            {ABOUT_DATA.journey.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.08}>
                <SpotlightCard className="journey-card">
                  <div className="journey-card-head">
                    <span className="journey-phase">{step.phase}</span>
                    <small>{step.period}</small>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="muted">{step.detail}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="about-explorer">
          <div className="filter-bar" role="tablist" aria-label="About sections">
            {ABOUT_DATA.pillars.map((pillar) => {
              const active = pillar.id === activePillar
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-tab ${active ? 'is-active' : ''}`}
                  onClick={() => setActivePillar(pillar.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="about-tab-pill"
                      className="filter-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="filter-tab-label">
                    {pillar.index} / {pillar.title}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="about-pillar-detail" role="tabpanel">
            <h3>{currentPillar.title}</h3>
            <p className="muted">{currentPillar.hint}</p>
            <ul className="pillar-list">
              {currentPillar.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <ScrollDivider />

        <div className="about-experience-section">
          <div className="section-heading-row" style={{ marginBottom: 14 }}>
            <Eyebrow number="D">EXPERIENCE &amp; ACHIEVEMENTS</Eyebrow>
            <span className="focus-hint">ACADEMIC &amp; HACKATHONS</span>
          </div>
          <p className="muted" style={{ maxWidth: 680, marginBottom: 32 }}>
            {EXPERIENCE_AND_ACHIEVEMENTS.professionalNote}
          </p>

          <div className="experience-timeline">
            {EXPERIENCE_AND_ACHIEVEMENTS.entries.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="experience-row">
                  <span className="experience-node" aria-hidden="true" />
                  <div className="experience-date">{item.date}</div>
                  <div className="experience-entry">
                    <small>{item.type}</small>
                    <h3>{item.title}</h3>
                    <div className="experience-org">{item.org}</div>
                    <p>{item.description}</p>
                    <p className="experience-contrib">
                      <strong>Contribution:</strong> {item.contribution}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
