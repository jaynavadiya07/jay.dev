import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu, Layers, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro, Eyebrow, PlaceholderPanel, CTA } from '../components/PageBits'
import { Reveal, ScrollDivider, ScrollParallax, ScrollTicker, SpotlightCard } from '../components/Interactions'
import { ABOUT_DATA, SITE_CONFIG } from '../data/portfolioData'

const ABOUT_TICKER = [
  'JAY NAVADIYA',
  'COMPUTER SCIENCE & ENGINEERING',
  'CHARUSAT CSE',
  'PROBLEM SOLVING',
  'INTERACTIVE WEB',
  'JAY.DEV',
]

const MODE_ICONS = {
  builder: Layers,
  systems: Cpu,
  craft: Sparkles,
  learner: Code2,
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
              <div className="about-photo-placeholder" role="img" aria-label="Profile portrait placeholder">
                <span>YOUR PHOTO / VISUAL</span>
                <b aria-hidden="true">＋</b>
                <small>Place your portrait in /public and replace this slot</small>
              </div>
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
                  <small>EDUCATION</small>
                  <span>B.Tech 2nd Year · CSE</span>
                </div>
                <div>
                  <small>UNIVERSITY</small>
                  <span>CHARUSAT</span>
                </div>
                <div>
                  <small>STATUS</small>
                  <span className="spec-gold">{SITE_CONFIG.availabilityText}</span>
                </div>
                <div>
                  <small>FOCUS</small>
                  <span>Web · DSA · Embedded</span>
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

        <div className="three-placeholder-grid">
          {ABOUT_DATA.pillars.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.06}>
              <PlaceholderPanel index={pillar.index} title={pillar.title} hint={pillar.hint} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
