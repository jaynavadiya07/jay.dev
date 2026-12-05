import { Suspense, lazy, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Pause, Play } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Eyebrow } from '../components/PageBits'
import {
  Magnetic,
  Reveal,
  ScrollDivider,
  ScrollTicker,
  SpotlightCard,
} from '../components/Interactions'
import DevTerminal from '../components/DevTerminal'
import { PROJECTS_DATA, SITE_CONFIG } from '../data/portfolioData'

const Orb = lazy(() => import('../components/Orb'))

const TICKER_ITEMS = [
  'JAY.DEV',
  'COMPUTER SCIENCE & ENGINEERING',
  'CREATIVE CODE',
  'SYSTEMS & WEB',
  'WIREFRAME WEBGL',
  'CHARUSAT CSE',
]

export default function Home() {
  const prefersReduced = useReducedMotion()
  const [orbPaused, setOrbPaused] = useState(Boolean(prefersReduced))
  const [orbMode, setOrbMode] = useState(prefersReduced ? 'text' : 'auto')
  const heroRef = useRef(null)

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const copyY = useTransform(heroScroll, [0, 1], [0, 64])
  const copyOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25])
  const orbY = useTransform(heroScroll, [0, 1], [0, -48])
  const orbScale = useTransform(heroScroll, [0, 1], [1, 0.88])

  const featuredProjects = PROJECTS_DATA.slice(0, 2)

  return (
    <>
      <section ref={heroRef} className="hero section-wrap">
        <motion.div
          className="hero-copy"
          style={prefersReduced ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.div
            className="availability"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="status-dot" aria-hidden="true" /> {SITE_CONFIG.availabilityText}{' '}
            <span className="availability-line" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            Ideas into
            <br />
            <span className="accent-word">digital</span>
            <br />
            <span className="outline-word">experiences.</span>
          </motion.h1>

          <motion.p
            className="hero-intro"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Hey, I&apos;m <strong>Jay Navadiya</strong> — a B.Tech 2nd Year Computer Science &amp; Engineering student at <strong>CHARUSAT</strong>. Curious, hands-on, and enthusiastic about building across web, software, and embedded systems.
          </motion.p>

          <div className="hero-actions">
            <Magnetic>
              <Link className="button button-primary" to="/projects">
                Explore my work <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Magnetic>
            <Link className="text-link" to="/about">
              Get to know me <ArrowDown size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-social">
            <a href={SITE_CONFIG.socials.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a href={SITE_CONFIG.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReduced ? undefined : { y: orbY, scale: orbScale }}
        >
          <div className="visual-label label-top">
            PARTICLE WIREFRAME <span>✳</span>
          </div>

          <Suspense
            fallback={
              <div className="orb-skeleton" aria-label="Loading 3D particle wireframe orb">
                <div className="orb-skeleton-ring" />
                <span>INITIALIZING 3D</span>
              </div>
            }
          >
            <Orb paused={orbPaused} mode={orbMode} />
          </Suspense>

          <div className="visual-coordinate">
            DRAG OR HOVER
            <br />
            TO INTERACT 3D
          </div>
          <div className="visual-label label-bottom">{SITE_CONFIG.locationLabel}</div>
          <div className="visual-cross cross-one" aria-hidden="true">
            +
          </div>
          <div className="visual-cross cross-two" aria-hidden="true">
            +
          </div>

          <div className="orb-controls">
            <div className="orb-mode-group" role="group" aria-label="3D formation mode">
              {[
                ['auto', 'Auto'],
                ['sphere', 'Sphere'],
                ['text', 'Jay Navadiya'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`orb-ctrl-btn ${orbMode === id ? 'is-active' : ''}`}
                  onClick={() => setOrbMode(id)}
                  aria-pressed={orbMode === id}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="orb-meta-controls">
              <button
                type="button"
                className="orb-ctrl-btn"
                onClick={() => setOrbPaused((prev) => !prev)}
                aria-label={orbPaused ? 'Resume 3D animation' : 'Pause 3D animation'}
              >
                {orbPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                <span>{orbPaused ? 'Resume' : 'Pause'}</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="hero-index" aria-hidden="true">
          <span>SCROLL TO EXPLORE</span>
          <div className="index-line" />
        </div>
      </section>

      <ScrollTicker items={TICKER_ITEMS} />

      <section className="home-intro section-wrap">
        <ScrollDivider />
        <Eyebrow number="01">A LITTLE INTRODUCTION &amp; INTERACTIVE SHELL</Eyebrow>
        <div className="home-intro-grid">
          <Reveal>
            <h2>
              Curiosity is
              <br />
              the <span>starting point.</span>
            </h2>
            <p className="home-intro-sub">
              I believe good digital work sits at the intersection of clear thinking, useful technology, and expressive design. Press <kbd>⌘K</kbd> anywhere to navigate.
            </p>
            <Link className="under-link" to="/about">
              More about me <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <DevTerminal />
          </Reveal>
        </div>
      </section>

      <section className="home-projects section-wrap">
        <ScrollDivider />
        <div className="section-heading-row">
          <Eyebrow number="02">SELECTED WORK</Eyebrow>
          <Link className="under-link" to="/projects">
            All 6 projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="home-placeholder-grid">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <Link className="home-project-link" to={`/projects/${project.slug}`}>
                <SpotlightCard className="placeholder-panel">
                  <div className="placeholder-top">
                    <span>
                      {project.number} / {project.category}
                    </span>
                    <span>OPEN CASE STUDY ↗</span>
                  </div>
                  {project.image ? (
                    <div className="home-project-thumb">
                      <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                    </div>
                  ) : project.status ? (
                    <div className="home-project-thumb home-project-branded">
                      <div className="project-branded-art">
                        <small>{project.status.toUpperCase()}</small>
                        <strong>{project.title}</strong>
                      </div>
                    </div>
                  ) : (
                    <div className="placeholder-mark" aria-hidden="true">
                      ＋
                    </div>
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-tech-row">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-bento section-wrap">
        <ScrollDivider />
        <Eyebrow number="03">EXPLORE FURTHER</Eyebrow>
        <div className="three-placeholder-grid" style={{ marginTop: 28 }}>
          <Reveal delay={0.02}>
            <Link to="/about" className="bento-nav-card">
              <SpotlightCard className="placeholder-panel">
                <div className="placeholder-top">
                  <span>01 / PROFILE</span>
                  <span>VIEW ↗</span>
                </div>
                <h3>About &amp; Mindset</h3>
                <p>Background, CSE focus areas, and how I approach building software.</p>
              </SpotlightCard>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/skills" className="bento-nav-card">
              <SpotlightCard className="placeholder-panel">
                <div className="placeholder-top">
                  <span>02 / TOOLKIT</span>
                  <span>VIEW ↗</span>
                </div>
                <h3>Skills &amp; Stack</h3>
                <p>Languages, frontend, backend, cloud, and tools I work with.</p>
              </SpotlightCard>
            </Link>
          </Reveal>
          <Reveal delay={0.14}>
            <Link to="/resume" className="bento-nav-card">
              <SpotlightCard className="placeholder-panel">
                <div className="placeholder-top">
                  <span>03 / CV</span>
                  <span>VIEW ↗</span>
                </div>
                <h3>Resume</h3>
                <p>Downloadable PDF area (coming soon) and profile snapshot.</p>
              </SpotlightCard>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="home-end section-wrap">
        <ScrollDivider />
        <Eyebrow number="04">HAVE SOMETHING IN MIND?</Eyebrow>
        <Reveal>
          <h2>
            Let&apos;s make
            <br />
            <em>something matter.</em>
          </h2>
        </Reveal>
        <Magnetic>
          <Link className="button button-primary" to="/contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Magnetic>
      </section>
    </>
  )
}
