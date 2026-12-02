import { Download, ExternalLink, FileText, Printer } from 'lucide-react'
import { PageIntro, Eyebrow, PlaceholderPanel } from '../components/PageBits'
import { Reveal } from '../components/Interactions'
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
              <small>{isAvailable ? 'PDF READY FOR DOWNLOAD' : 'RESUME PLACEHOLDER'}</small>
              <h2>{isAvailable ? 'Jay Navadiya — Resume.pdf' : 'Upload your CV PDF'}</h2>
              <p>
                {isAvailable
                  ? 'Download or open the latest PDF version of my resume.'
                  : 'Place your PDF at public/Jay-Navadiya-Resume.pdf and set resumeAvailable: true in src/data/portfolioData.js.'}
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
              <PlaceholderPanel index={card.index} title={card.title} hint={card.hint} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
