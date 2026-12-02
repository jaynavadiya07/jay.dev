import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SpotlightCard } from './Interactions'

export function Eyebrow({ number, children }) {
  return (
    <div className="section-kicker">
      <span>{number}</span> / {children}
    </div>
  )
}

export function PageIntro({ number, label, title, accent, description }) {
  return (
    <section className="page-intro section-wrap">
      <Eyebrow number={number}>{label}</Eyebrow>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
        <br />
        <em>{accent}</em>
      </motion.h1>
      {description && <p className="page-lede">{description}</p>}
    </section>
  )
}

export function PlaceholderPanel({
  title = 'Add your content here',
  hint = 'Replace this placeholder with your details when you are ready.',
  index = '01',
  children,
}) {
  return (
    <SpotlightCard className="placeholder-panel">
      <div className="placeholder-top">
        <span>{index} / CONTENT SLOT</span>
        <span>EDITABLE ↗</span>
      </div>
      <div className="placeholder-mark" aria-hidden="true">
        ＋
      </div>
      <h3>{title}</h3>
      <p>{hint}</p>
      {children}
    </SpotlightCard>
  )
}

export function CTA({ to = '/contact', children = 'Start a conversation' }) {
  return (
    <Link className="button button-primary" to={to}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  )
}
