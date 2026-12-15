import { Download, ExternalLink, FileText, Printer } from 'lucide-react'
import { PageIntro, Eyebrow } from '../components/PageBits'
import { Reveal, SpotlightCard } from '../components/Interactions'
import { RESUME_SUMMARY, SITE_CONFIG } from '../data/portfolioData'

export default function Resume() {
  const isAvailable = SITE_CONFIG.resumeAvailable

  return (
    <>
      <PageIntro
        number="05"
        label="RESUME / CV"
        title="A snapshot of"
        accent="my journey."
        description="A dedicated space for your downloadable resume PDF and a quick summary of your education, experience, and engineering strengths."
      />

      <section className="section-wrap content-section resume-layout">
        <Reveal>
          <div className="resume-file">
            <div className="resume-file-icon" aria-hidden="true">
              <FileText size={32} />
            </div>
            <div className="resume-file-copy">
              <small>{isAvailable ? 'PDF READY FOR DOWNLOAD' : 'PRINTABLE PROFILE SUMMARY'}</small>
              <h2>{isAvailable ? 'Jay Navadiya — Resume.pdf' : 'Jay Navadiya — CV Snapshot'}</h2>
              <p>
                {isAvailable
                  ? 'Download or preview the latest PDF version of my resume.'
                  : 'Downloadable PDF is being finalized. Print or save this structured summary as PDF in the meantime.'}
              </p>
            </div>

            <div className="resume-actions">
              {isAvailable ? (
                <>
                  <a className="button button-primary" href={SITE_CONFIG.resumeFilePath} download>
                    <Download size={16} aria-hidden="true" /> Download PDF
                  </a>
                  <a
                    className="button button-ghost"
                    href={SITE_CONFIG.resumeFilePath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={15} aria-hidden="true" /> Preview
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => window.print()}
                  title="Print or save this summary page as PDF"
                >
                  <Printer size={15} aria-hidden="true" /> Print summary
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="resume-summary">
            <Eyebrow number="01">QUICK SUMMARY</Eyebrow>
            <h2>
              Professional
              <br />
              <em>profile.</em>
            </h2>
            <p>{RESUME_SUMMARY.profileText}</p>
          </div>
        </Reveal>

        <div className="three-placeholder-grid">
          {RESUME_SUMMARY.cards.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 0.06}>
              <SpotlightCard className="placeholder-panel">
                <div className="placeholder-top">
                  <span>{card.index} / PROFILE</span>
                  <span>VERIFIED</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.hint}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
