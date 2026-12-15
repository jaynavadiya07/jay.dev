import { useEffect } from 'react'
import { PROJECTS_DATA, SITE_CONFIG } from '../data/portfolioData'

const pageMeta = {
  '/': [
    'Jay Navadiya | JAY.DEV — Full-Stack & AI Developer',
    'Official portfolio of Jay Navadiya (JAY.DEV) — Computer Science undergraduate at CHARUSAT and full-stack developer building web software and AI-powered applications.',
  ],
  '/about': [
    'About | Jay Navadiya',
    'Learn about Jay Navadiya, his background in Computer Science, technical interests, and personal journey in software development.',
  ],
  '/projects': [
    'Projects | Jay Navadiya',
    'Explore software, web development, and computer science projects by Jay Navadiya.',
  ],
  '/skills': [
    'Skills | Jay Navadiya',
    'Programming languages, frameworks, tools, and technologies used by Jay Navadiya.',
  ],
  '/resume': [
    'Resume | Jay Navadiya',
    'View or download the professional resume and profile summary of Jay Navadiya.',
  ],
  '/contact': [
    'Contact | Jay Navadiya',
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

    let imageUrl = `${SITE_CONFIG.domain}/og-image.svg`

    if (!metaEntry && normalizedPath.startsWith('/projects/')) {
      const slug = normalizedPath.replace('/projects/', '')
      const project = PROJECTS_DATA.find((item) => item.slug === slug)
      if (project) {
        metaEntry = [
          `${project.title} | Projects — Jay Navadiya`,
          project.summary || `Case study and technical details for ${project.title} by Jay Navadiya.`,
        ]
        if (project.image) {
          imageUrl = `${SITE_CONFIG.domain}${project.image}`
        }
      }
    }

    if (!metaEntry) {
      isNotFound = true
      metaEntry = [
        'Page Not Found | Jay Navadiya',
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
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl)
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname])
}
