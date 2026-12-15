import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, LayoutGrid, Layers, Search } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { PageIntro } from '../components/PageBits'
import { Reveal, SpotlightCard } from '../components/Interactions'
import { PROJECTS_DATA } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

export default function Projects() {
  const navigate = useNavigate()
  const prefersReduced = useReducedMotion()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [viewMode, setViewMode] = useState('deck')
  const [activeIndex, setActiveIndex] = useState(0)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS_DATA.map((p) => p.category)))
    return ['ALL', ...unique]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS_DATA.filter((p) => {
      const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [query, selectedCategory])

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0

  const goToIndex = (nextIdx) => {
    if (!filtered.length) return
    const wrapped = (nextIdx + filtered.length) % filtered.length
    setActiveIndex(wrapped)
    soundEngine.playCardChime(wrapped)
  }

  const handleDeckKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToIndex(safeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToIndex(safeIndex - 1)
    }
  }

  return (
    <>
      <PageIntro
        number="02"
        label="PORTFOLIO / PROJECTS"
        title="Selected"
        accent="work."
        description="Browse projects in the interactive card deck — swipe or move cards left and right, or click the active card to open its full case study."
      />

      <section className="section-wrap content-section">
        <div className="projects-toolbar">
          <search className="search-box">
            <Search size={15} aria-hidden="true" />
            <label htmlFor="project-search" className="visually-hidden">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIndex(0)
              }}
              placeholder="Filter by title or technology..."
            />
          </search>

          <div className="projects-toolbar-right">
            <div className="filter-bar" role="group" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-tab ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedCategory(cat)
                      setActiveIndex(0)
                    }}
                    aria-pressed={active}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-cat-pill"
                        className="filter-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="filter-tab-label">{cat}</span>
                  </button>
                )
              })}
            </div>

            <div className="view-toggle" role="group" aria-label="Projects layout view">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'deck' ? 'is-active' : ''}`}
                onClick={() => setViewMode('deck')}
                aria-pressed={viewMode === 'deck'}
              >
                <Layers size={14} aria-hidden="true" /> Deck
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid size={14} aria-hidden="true" /> Grid
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No projects match &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => {
                setQuery('')
                setSelectedCategory('ALL')
                setActiveIndex(0)
              }}
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === 'deck' ? (
          <div
            className="project-deck-wrapper"
            tabIndex={0}
            onKeyDown={handleDeckKeyDown}
            aria-label="Interactive project card deck. Use left and right arrow keys or buttons to browse cards."
          >
            <div className="project-deck-stage">
              {filtered.map((project, idx) => {
                const offset = idx - safeIndex
                const absOffset = Math.abs(offset)
                const isFront = offset === 0

                if (absOffset > 2) return null

                const translateX = offset * 175
                const scale = isFront ? 1 : Math.max(0.82, 1 - absOffset * 0.1)
                const rotate = offset * 4
                const opacity = isFront ? 1 : Math.max(0.45, 1 - absOffset * 0.28)
                const zIndex = 10 - absOffset

                return (
                  <motion.article
                    key={project.slug}
                    className={`deck-card ${isFront ? 'is-front' : 'is-side'}`}
                    style={{ zIndex }}
                    initial={false}
                    animate={{
                      x: translateX,
                      scale,
                      rotate: prefersReduced ? 0 : rotate,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    drag={isFront && !prefersReduced ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.42}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -75 || info.velocity.x < -300) {
                        goToIndex(safeIndex + 1)
                      } else if (info.offset.x > 75 || info.velocity.x > 300) {
                        goToIndex(safeIndex - 1)
                      }
                    }}
                    onClick={() => {
                      if (isFront) {
                        navigate(`/projects/${project.slug}`)
                      } else {
                        goToIndex(idx)
                      }
                    }}
                  >
                    <SpotlightCard className="deck-card-inner">
                      <div className="project-slot-art deck-card-art">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            decoding="async"
                            className="project-slot-img"
                          />
                        ) : project.status ? (
                          <div className="project-branded-art">
                            <small>{project.number} // {project.status.toUpperCase()}</small>
                            <strong>{project.title}</strong>
                          </div>
                        ) : (
                          <>
                            <span>PROJECT {project.number}</span>
                            <b aria-hidden="true">＋</b>
                          </>
                        )}
                        <span className="deck-card-badge">
                          {isFront ? 'DRAG OR CLICK TO OPEN' : 'CLICK TO FOCUS'}
                        </span>
                      </div>

                      <div className="project-slot-info">
                        <div>
                          <small>{project.category}</small>
                          <h3>{project.title}</h3>
                          <p>{project.summary}</p>
                          <div className="project-tech-row">
                            {project.technologies.slice(0, 4).map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                          </div>
                          {(project.githubUrl || project.liveUrl) && (
                            <div className="project-card-actions">
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Github size={13} aria-hidden="true" /> GitHub
                                </a>
                              )}
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        <ArrowUpRight aria-hidden="true" />
                      </div>
                    </SpotlightCard>
                  </motion.article>
                )
              })}
            </div>

            <div className="deck-controls">
              <button
                type="button"
                className="button button-ghost deck-nav-btn"
                onClick={() => goToIndex(safeIndex - 1)}
                aria-label="Previous project card"
              >
                <ArrowLeft size={16} aria-hidden="true" /> Prev
              </button>

              <div className="deck-dots" role="tablist" aria-label="Select project card">
                {filtered.map((p, idx) => (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    aria-label={`Select ${p.title}`}
                    className={`deck-dot ${idx === safeIndex ? 'is-active' : ''}`}
                    onClick={() => goToIndex(idx)}
                  />
                ))}
                <span className="deck-counter">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                className="button button-ghost deck-nav-btn"
                onClick={() => goToIndex(safeIndex + 1)}
                aria-label="Next project card"
              >
                Next <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="project-placeholder-grid">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article
                  className="project-slot"
                  role="link"
                  tabIndex={0}
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      navigate(`/projects/${project.slug}`)
                    }
                  }}
                >
                  <SpotlightCard className="project-slot-inner">
                    <div className="project-slot-art">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="project-slot-img"
                        />
                      ) : project.status ? (
                        <div className="project-branded-art">
                          <small>{project.number} // {project.status.toUpperCase()}</small>
                          <strong>{project.title}</strong>
                        </div>
                      ) : (
                        <>
                          <span>PROJECT {project.number}</span>
                          <b aria-hidden="true">＋</b>
                        </>
                      )}
                    </div>
                    <div className="project-slot-info">
                      <div>
                        <small>{project.category}</small>
                        <h3>{project.title}</h3>
                        <p>{project.summary}</p>
                        <div className="project-tech-row">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                        {(project.githubUrl || project.liveUrl) && (
                          <div className="project-card-actions">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Github size={13} aria-hidden="true" /> GitHub
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                              >
                                Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      <ArrowUpRight aria-hidden="true" />
                    </div>
                  </SpotlightCard>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
