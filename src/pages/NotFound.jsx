import { Link } from 'react-router-dom'
import { ArrowLeft, FolderGit2, Mail } from 'lucide-react'
import { PageIntro } from '../components/PageBits'

export default function NotFound() {
  return (
    <section className="section-wrap" style={{ minHeight: '65vh', paddingTop: 90, paddingBottom: 90 }}>
      <PageIntro
        number="404"
        label="PAGE NOT FOUND"
        title="This page"
        accent="doesn't exist."
        description="The link may be outdated, or the page may have moved. Use one of the routes below to get back on track."
      />
      <div className="notfound-actions">
        <Link className="button button-primary" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back home
        </Link>
        <Link className="button button-ghost" to="/projects">
          <FolderGit2 size={16} aria-hidden="true" /> View projects
        </Link>
        <Link className="button button-ghost" to="/contact">
          <Mail size={16} aria-hidden="true" /> Contact
        </Link>
      </div>
    </section>
  )
}
