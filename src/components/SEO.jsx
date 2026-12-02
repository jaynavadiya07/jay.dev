import { useEffect } from 'react'
import { PROJECTS_DATA, SITE_CONFIG } from '../data/portfolioData'

const pageMeta = {
  '/': [
    'Jay Navadiya | JAY.DEV — Developer Portfolio',
    'Official portfolio of Jay Navadiya, a Computer Science and Engineering student and developer. Explore projects, skills, experience, resume, and ways to connect.',
  ],
  '/about': [
    'About Jay Navadiya | JAY.DEV',
    'Learn about Jay Navadiya, his background in Computer Science, technical interests, and personal journey in software development.',
  ],
  '/projects': [
    'Projects by Jay Navadiya | JAY.DEV',
    'Explore software, web development, and computer science projects by Jay Navadiya.',
  ],
  '/skills': [
    'Skills & Technologies | Jay Navadiya',
    'Programming languages, frameworks, tools, and technologies used by Jay Navadiya.',
  ],
  '/resume': [
    'Resume | Jay Navadiya',
    'View or download the professional resume and profile summary of Jay Navadiya.',
  ],
  '/contact': [
    'Contact Jay Navadiya | JAY.DEV',
    'Get in touch with Jay Navadiya for internships, collaborations, projects, and engineering conversations.',
  ],
}

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function usePageSEO(pathname) {
  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    let metaEntry = pageMeta[normalizedPath]
    let isNotFound = false

    if (!metaEntry && normalizedPath.startsWith('/projects/')) {
      const slug = normalizedPath.replace('/projects/', '')
      const project = PROJECTS_DATA.find((item) => item.slug === slug)
      if (project) {
        metaEntry = [
          `${project.title} | Projects — Jay Navadiya`,
          project.summary || `Case study and technical details for ${project.title} by Jay Navadiya.`,
        ]
      }
    }

    if (!metaEntry) {
      isNotFound = true
      metaEntry = [
        'Page Not Found | Jay Navadiya — JAY.DEV',
        'The requested page could not be found. Return to the JAY.DEV portfolio homepage.',
      ]
    }

    const [title, description] = metaEntry
    const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath}`

    document.title = title
    setMetaTag('meta[name="description"]', 'name', 'description', description)
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      isNotFound ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    )
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname])
}
