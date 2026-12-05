import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { PageIntro, PlaceholderPanel } from '../components/PageBits'
import { ScrollParallax } from '../components/Interactions'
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
          description={`No project found for "${slug}". Choose one of the six project slots from the Projects page.`}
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
              <img src={project.image} alt={`${project.title} hardware prototype`} className="detail-cover-img" />
            ) : (
              <>
                <span>PROJECT COVER IMAGE / VIDEO</span>
                <b aria-hidden="true">＋</b>
                <small>Set project.image in src/data/portfolioData.js</small>
              </>
            )}
          </div>
        </ScrollParallax>

        <div className="detail-facts">
          <PlaceholderPanel index="01" title="Overview" hint={project.summary} />
          <PlaceholderPanel index="02" title="Your contribution" hint={project.role} />
          <PlaceholderPanel index="03" title="Technology" hint="Stack & tools used in this build.">
            <div className="project-tech-row" style={{ marginTop: 14 }}>
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </PlaceholderPanel>
        </div>

        <div className="detail-long-placeholder">
          <h2>
            Architecture &amp; <em>highlights.</em>
          </h2>
          <p>{project.description}</p>

          <ul className="pillar-list" style={{ marginBottom: 28 }}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {project.technicalDetails && (
            <div className="tech-detail-grid">
              {project.technicalDetails.map((item) => (
                <div className="tech-detail-card" key={item.label}>
                  <small>{item.label.toUpperCase()}</small>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          )}

          {project.hasSimulation ? (
            <PathFinderSim />
          ) : (
            <div className="detail-image-slot">ADD SCREENSHOTS / ARCHITECTURE DIAGRAMS ＋</div>
          )}

          <div className="detail-links" style={{ marginTop: 28 }}>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="detail-link-muted">Live demo: Not available currently</span>
            )}
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} aria-hidden="true" /> Source code <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="detail-link-muted">GitHub: Add githubUrl when ready</span>
            )}
          </div>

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
