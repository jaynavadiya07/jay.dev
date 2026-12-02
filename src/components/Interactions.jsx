import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.32 })
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.32 })
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [prefersReduced])

  useEffect(() => {
    if (!enabled) return
    const move = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }
    const down = () => setActive(true)
    const up = () => setActive(false)
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      className={`custom-cursor ${visible ? 'cursor-visible' : ''} ${active ? 'cursor-active' : ''}`}
      style={{ x: sx, y: sy }}
      aria-hidden="true"
    >
      <span />
    </motion.div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 })
  const [percent, setPercent] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const p = Math.round(latest * 100)
    setPercent(p)
    setShowTop(latest > 0.12)
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <motion.span style={{ scaleX }} />
      </div>
      <motion.button
        type="button"
        className="scroll-hud-btn"
        onClick={scrollToTop}
        initial={false}
        animate={{ opacity: showTop ? 1 : 0, y: showTop ? 0 : 16, pointerEvents: showTop ? 'auto' : 'none' }}
        transition={{ duration: 0.25 }}
        aria-label="Scroll back to top"
      >
        <span>{String(percent).padStart(2, '0')}%</span>
        <ArrowUp size={13} aria-hidden="true" />
      </motion.button>
    </>
  )
}

export function ScrollTicker({ items = [] }) {
  return (
    <div className="scroll-ticker" aria-hidden="true">
      <div className="scroll-ticker-track">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <span key={`${item}-${idx}`} className="scroll-ticker-item">
            {item} <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  )
}

export function ScrollParallax({ children, offset = 40, className = '' }) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }}>{children}</motion.div>
    </div>
  )
}

export function ScrollDivider() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return <div className="scroll-divider-static" aria-hidden="true" />

  return (
    <motion.div
      className="scroll-divider"
      initial={{ scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    />
  )
}

export function Magnetic({ children, className = '', strength = 0.18 }) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 280, damping: 20 })
  const sy = useSpring(y, { stiffness: 280, damping: 20 })

  const handleMove = (event) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: sx, y: sy }}
    >
      {children}
    </motion.div>
  )
}

export function SpotlightCard({ children, className = '', ...props }) {
  const cardRef = useRef(null)

  const handlePointerMove = (event) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    cardRef.current.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onPointerMove={handlePointerMove}
      {...props}
    >
      {children}
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 26, className = '' }) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
