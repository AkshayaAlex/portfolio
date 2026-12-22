import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { CONTACT, PROFILE } from '../data/portfolioData'

const swissEase = [0.16, 1, 0.3, 1]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    if (CONTACT.formEndpoint) {
      try {
        setSubmitting(true)
        const response = await fetch(CONTACT.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) {
          throw new Error('Request failed')
        }
        setSubmitted(true)
        setForm({ name: '', email: '', message: '' })
      } catch {
        setSubmitError('Could not send right now. Please email me directly instead.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitted) setSubmitted(false)
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section index */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: swissEase }}
          className="border-t border-hairline pt-4 mb-12 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          <span className="text-vermilion">05 / CONTACT</span>
          <span className="text-stone">Direct Channels</span>
        </motion.div>

        {/* Massive editorial CTA heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: swissEase }}
          className="font-display text-[clamp(2.5rem,6.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-carbon max-w-4xl"
        >
          {CONTACT.heading}
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 border-t border-hairline divide-y lg:divide-y-0 lg:divide-x divide-hairline">
          {/* Left column — invitation, email & social hairline grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: swissEase }}
            className="lg:col-span-6 py-10 lg:pr-12 flex flex-col justify-between"
          >
            <p className="max-w-md text-base sm:text-[17px] leading-[1.75] text-stone">
              {CONTACT.invitation}
            </p>

            <div className="mt-12 space-y-8">
              {/* Email block with copy button */}
              <div className="border-t border-hairline pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-3">
                  Email Address
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-medium text-carbon transition-colors hover:text-vermilion break-all"
                  >
                    <Mail size={18} strokeWidth={1.75} className="shrink-0 text-vermilion" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-hairline-strong bg-putty/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-carbon transition-colors hover:border-vermilion hover:text-vermilion cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={12} strokeWidth={2} className="text-vermilion" />
                        <span className="text-vermilion">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} strokeWidth={1.75} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social profiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 sm:pr-6 text-carbon transition-colors hover:text-vermilion"
                >
                  <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]">
                    <LinkedinIcon size={15} />
                    LinkedIn
                  </span>
                  <span className="font-mono text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 sm:pl-6 text-carbon transition-colors hover:text-vermilion"
                >
                  <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]">
                    <GithubIcon size={15} />
                    GitHub
                  </span>
                  <span className="font-mono text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column — clean Swiss hairline form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.06, ease: swissEase }}
            className="lg:col-span-6 py-10 lg:pl-12"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full border-b border-hairline-strong bg-transparent py-3 text-sm text-carbon placeholder:text-stone/60 transition-colors focus:border-vermilion focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-2 font-mono text-[11px] text-vermilion">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full border-b border-hairline-strong bg-transparent py-3 text-sm text-carbon placeholder:text-stone/60 transition-colors focus:border-vermilion focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-2 font-mono text-[11px] text-vermilion">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me briefly about your project or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none border-b border-hairline-strong bg-transparent py-3 text-sm text-carbon placeholder:text-stone/60 transition-colors focus:border-vermilion focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-2 font-mono text-[11px] text-vermilion">{errors.message}</p>
                )}
              </div>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-3 bg-carbon px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-alabaster transition-colors duration-200 hover:bg-vermilion disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <span>→</span>
                </button>

                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                  {CONTACT.formEndpoint ? 'Direct delivery enabled' : 'Or email directly'}
                </span>
              </div>

              {submitError && (
                <p role="alert" className="font-mono text-[11px] text-vermilion">
                  {submitError}
                </p>
              )}

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="border border-vermilion/40 bg-putty px-4 py-3 text-xs leading-[1.6] text-carbon"
                >
                  {CONTACT.formEndpoint ? (
                    'Thanks for reaching out — your message has been sent.'
                  ) : (
                    <>
                      Message validated successfully. Add a Formspree endpoint in{' '}
                      <code className="font-mono text-[11px]">portfolioData.js</code> to receive
                      submissions automatically, or reach out directly via{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="underline underline-offset-2 hover:text-vermilion"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </>
                  )}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
