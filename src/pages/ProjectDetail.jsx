import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { PageIntro } from '../components/PageBits'
import { Reveal, ScrollParallax, SpotlightCard } from '../components/Interactions'
import PathFinderSim from '../components/PathFinderSim'
import { PROJECTS_DATA } from '../data/portfolioData'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = PROJECTS_DATA.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? PROJECTS_DATA[index] : null

  if (!project) {
    return (
      <section className="section-wrap" style={{ minHeight: '60vh', paddingTop: 90, paddingBottom: 90 }}>
        <PageIntro
          number="404"
          label="PROJECT NOT FOUND"
          title="Unknown"
          accent="project slot."
          description={`No project found for "${slug}". Choose one of the project slots from the Projects page.`}
        />
        <Link className="button button-primary" to="/projects">
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </Link>
      </section>
    )
  }

  const prevProject = index > 0 ? PROJECTS_DATA[index - 1] : null
  const nextProject = index < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[index + 1] : null

  return (
    <>
      <section className="section-wrap detail-back">
        <Link to="/projects">
          <ArrowLeft size={15} aria-hidden="true" /> BACK TO PROJECTS
        </Link>
        <span>
          PROJECT {project.number} / {project.year}
        </span>
      </section>

      <PageIntro
        number={project.number}
        label={`PROJECT CASE STUDY // ${project.category}`}
        title={project.title}
        accent={project.year}
        description={project.description}
      />

      <section className="section-wrap content-section">
        <ScrollParallax offset={22}>
          <div className="detail-hero-placeholder">
            {project.image ? (
              <img src={project.image} alt={`${project.title} preview`} decoding="async" className="detail-cover-img" />
            ) : project.status ? (
              <div className="project-branded-art project-branded-hero">
                <small>{project.number} // {project.status.toUpperCase()}</small>
                <strong>{project.title}</strong>
              </div>
            ) : (
              <>
                <span>PROJECT COVER IMAGE / VIDEO</span>
                <b aria-hidden="true">＋</b>
                <small>Set project.image in src/data/portfolioData.js</small>
              </>
            )}
          </div>
        </ScrollParallax>

        <div className="detail-spec-grid">
          <Reveal delay={0.02}>
            <SpotlightCard className="detail-spec-card">
              <small>01 / PROBLEM</small>
              <h3>Problem Solved</h3>
              <p>{project.problem || project.summary}</p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.05}>
            <SpotlightCard className="detail-spec-card">
              <small>02 / SOLUTION</small>
              <h3>Solution Implemented</h3>
              <p>{project.solution || project.description}</p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="detail-spec-card">
              <small>03 / CONTRIBUTION</small>
              <h3>My Role ({project.status || 'Completed'})</h3>
              <p>{project.role}</p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.11}>
            <SpotlightCard className="detail-spec-card">
              <small>04 / TECH STACK</small>
              <h3>Technologies</h3>
              <div className="project-tech-row" style={{ marginTop: 12 }}>
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <div className="detail-architecture">
          <div className="detail-arch-header">
            <small>04 / ENGINEERING BREAKDOWN</small>
            <h2>
              Architecture &amp; <em>highlights.</em>
            </h2>
          </div>

          <div className="detail-arch-grid">
            <Reveal>
              <div className="detail-arch-col">
                <h3>Key Highlights</h3>
                <ol className="detail-highlight-list">
                  {project.highlights.map((item, idx) => (
                    <li key={item}>
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {project.technicalDetails && (
              <Reveal delay={0.08}>
                <div className="detail-arch-col">
                  <h3>Technical Implementation</h3>
                  <div className="detail-tech-list">
                    {project.technicalDetails.map((item) => (
                      <div className="detail-tech-row" key={item.label}>
                        <small>{item.label}</small>
                        <p>{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {project.hasSimulation && <PathFinderSim />}

          {!project.liveUrl && !project.githubUrl && (
            <div className="detail-image-slot">
              {project.status || 'In Progress'} — Repository &amp; live deployment links will be published once released.
            </div>
          )}

          {(project.liveUrl || (project.githubUrl && !project.hideRepoInDetail)) && (
            <div className="detail-links" style={{ marginTop: 28 }}>
              {project.liveUrl && (
                <a
                  className="button button-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && !project.hideRepoInDetail && (
                <a
                  className="button button-ghost"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} aria-hidden="true" /> View on GitHub
                </a>
              )}
            </div>
          )}

          <nav className="detail-pager" aria-label="Project navigation">
            {prevProject ? (
              <Link to={`/projects/${prevProject.slug}`}>
                <ArrowLeft size={14} aria-hidden="true" /> {prevProject.number} {prevProject.title}
              </Link>
            ) : (
              <span />
            )}
            {nextProject && (
              <Link to={`/projects/${nextProject.slug}`}>
                {nextProject.number} {nextProject.title} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </section>
    </>
  )
}
