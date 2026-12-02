import { useRef, useState } from 'react'
import { AlertCircle, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { PageIntro, Eyebrow } from '../components/PageBits'
import { SITE_CONFIG } from '../data/portfolioData'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || ''

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name') {
    if (!trimmed) return 'Please enter your name.'
    if (trimmed.length < 2) return 'Name must be at least 2 characters.'
    return ''
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email address.'
    return ''
  }
  if (name === 'message') {
    if (!trimmed) return 'Please enter a message.'
    if (trimmed.length < 10) return 'Message should be at least 10 characters.'
    return ''
  }
  return ''
}

export default function Contact() {
  const isConfigured = Boolean(FORMSPREE_ENDPOINT)
  const publicEmail = SITE_CONFIG.email

  const [values, setValues] = useState({ name: '', email: '', message: '', _gotcha: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' })
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    if (name === '_gotcha') return
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const validateAllAndFocus = () => {
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return false
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return false
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return false
    }
    return true
  }

  const openMailClient = () => {
    if (!validateAllAndFocus()) return
    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMessage:\n${values.message.trim()}`
    )
    window.location.href = `mailto:${publicEmail}?subject=${subject}&body=${body}`
    setStatus({
      type: 'info',
      text: `Opened your default email client addressed to ${publicEmail}. Send the composed draft to deliver your message.`,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateAllAndFocus()) return
    if (values._gotcha) return

    if (!isConfigured) {
      setStatus({
        type: 'error',
        text: 'Automated Formspree delivery is not configured yet (missing VITE_FORMSPREE_ENDPOINT). Use "Send via Email App" below to email jaynavadiya07@gmail.com directly.',
      })
      return
    }

    setStatus({ type: 'submitting', text: 'Sending message...' })

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setValues({ name: '', email: '', message: '', _gotcha: '' })
      setTouched({ name: false, email: false, message: false })
      setErrors({ name: '', email: '', message: '' })
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      })
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to send via Formspree right now. You can use "Send via Email App" to email ${publicEmail} directly.`,
      })
    }
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(publicEmail)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  return (
    <>
      <PageIntro
        number="06"
        label="CONTACT / SAY HELLO"
        title="Have an idea?"
        accent="Let's talk!"
        description="Reach out for software engineering opportunities, internships, collaborations, or technical conversations."
      />

      <section className="section-wrap content-section contact-layout">
        <div className="contact-copy">
          <Eyebrow number="01">GET IN TOUCH</Eyebrow>
          <h2>
            Open to
            <br />
            <em>good conversations.</em>
          </h2>
          <p>
            Whether you have a project, internship opportunity, or collaboration in mind, feel free to send a message or reach out directly.
          </p>

          <div className="contact-email-row">
            <a className="contact-email" href={`mailto:${publicEmail}`}>
              {publicEmail} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="button button-ghost copy-email-btn"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copiedEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact-socials">
            <a href={SITE_CONFIG.socials.github} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" /> GitHub
            </a>
            <a href={SITE_CONFIG.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${publicEmail}`}>
              <Mail aria-hidden="true" /> Email
            </a>
          </div>
        </div>

        <form className="contact-form contact-form-modern" onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className={`form-config-banner ${isConfigured ? 'is-ready' : 'is-unconfigured'}`}>
            <AlertCircle size={15} aria-hidden="true" />
            <span>
              {isConfigured
                ? 'Live Formspree delivery enabled.'
                : 'Formspree not configured (VITE_FORMSPREE_ENDPOINT missing) — direct Mail App sender is ready.'}
            </span>
          </div>

          <input
            type="text"
            name="_gotcha"
            value={values._gotcha}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="visually-hidden"
          />

          <div className="form-field">
            <label htmlFor="contact-name" className="visually-hidden">
              Your Name
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your Name"
              required
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.name && Boolean(errors.name)}
              aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
            />
            {touched.name && errors.name && (
              <span id="contact-name-error" className="field-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="visually-hidden">
              Your Email
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              autoCapitalize="none"
              placeholder="Your Email"
              required
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.email && Boolean(errors.email)}
              aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
            />
            {touched.email && errors.email && (
              <span id="contact-email-error" className="field-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message" className="visually-hidden">
              Message
            </label>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me about your project, internship, or collaboration idea..."
              required
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.message && Boolean(errors.message)}
              aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
            />
            {touched.message && errors.message && (
              <span id="contact-message-error" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <div className="contact-submit-stack">
            <button
              className="button button-pill-primary"
              type="submit"
              disabled={status.type === 'submitting'}
            >
              {status.type === 'submitting' ? 'Sending...' : 'Send Message'}{' '}
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="button button-ghost button-pill-secondary"
              onClick={openMailClient}
            >
              <Mail size={15} aria-hidden="true" /> Send via Email App ({publicEmail})
            </button>
          </div>

          <div role="status" aria-live="polite" className={`form-status form-status-${status.type}`}>
            {status.text}
          </div>
        </form>
      </section>
    </>
  )
}
