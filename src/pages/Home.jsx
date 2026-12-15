import { Suspense, lazy, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Download, FileText, Github, Linkedin } from 'lucide-react'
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
  const heroRef = useRef(null)

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const copyY = useTransform(heroScroll, [0, 1], [0, 36])
  const copyOpacity = useTransform(heroScroll, [0, 0.9], [1, 0.35])
  const orbY = useTransform(heroScroll, [0, 1], [0, -28])
  const orbScale = useTransform(heroScroll, [0, 1], [1, 0.92])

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
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Jay
            <br />
            <span className="accent-word">Navadiya</span>
            <br />
            <span className="outline-word">builds web &amp; AI.</span>
          </motion.h1>

          <p className="hero-role">
            Computer Science Undergraduate | Full-Stack Developer | AI-Powered Applications
          </p>

          <motion.p
            className="hero-intro"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.12, duration: 0.4 }}
          >
            B.Tech CSE undergraduate at <strong>CHARUSAT</strong> building full-stack web software, AI-powered applications, and reliable systems.
          </motion.p>

          <div className="hero-actions">
            <Magnetic>
              <Link className="button button-primary" to="/projects">
                View Projects <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Magnetic>
            {SITE_CONFIG.resumeAvailable ? (
              <a className="button button-ghost" href={SITE_CONFIG.resumeFilePath} download>
                <Download size={15} aria-hidden="true" /> Download Resume
              </a>
            ) : (
              <Link className="button button-ghost" to="/resume">
                <FileText size={15} aria-hidden="true" /> Download Resume
              </Link>
            )}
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
          <Suspense
            fallback={
              <div className="orb-skeleton" aria-label="Loading 3D particle wireframe orb">
                <div className="orb-skeleton-ring" />
                <span>INITIALIZING 3D</span>
              </div>
            }
          >
            <Orb paused={Boolean(prefersReduced)} mode={prefersReduced ? 'text' : 'auto'} />
          </Suspense>

          <div className="visual-cross cross-one" aria-hidden="true">
            +
          </div>
          <div className="visual-cross cross-two" aria-hidden="true">
            +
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
              I believe good digital work sits at the intersection of clear thinking, useful technology, and expressive design.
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
            All {PROJECTS_DATA.length} projects <ArrowUpRight size={15} aria-hidden="true" />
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
                      <img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />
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
