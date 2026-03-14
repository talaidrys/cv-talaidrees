import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Twitter, Phone, FileDown, Send } from 'lucide-react'
import { SectionReveal } from './SectionReveal'
import { getAssetUrl } from '../hooks/usePortfolioData'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID' // Replace with your Formspree form ID

export function Contact({ contact }) {
  const [formStatus, setFormStatus] = useState('idle') // idle | sending | sent | error

  if (!contact) return null

  const cvUrl = getAssetUrl(contact.cvPdfPath)

  const socialLinks = [
    { href: contact.email ? `mailto:${contact.email}` : null, icon: Mail, label: 'Email', newTab: false },
    { href: contact.phone ? `tel:${contact.phone}` : null, icon: Phone, label: contact.phone || 'Phone', newTab: false },
    { href: contact.linkedin, icon: Linkedin, label: 'LinkedIn', newTab: true },
    { href: contact.github, icon: Github, label: 'GitHub', newTab: true },
    { href: contact.twitter, icon: Twitter, label: 'Twitter', newTab: true },
  ].filter((l) => l.href)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus('sending')
    const form = e.target
    const formData = new FormData(form)

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) setFormStatus('sent')
      else setFormStatus('error')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <SectionReveal id="contact" className="py-20 px-6 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Get in touch
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Reach out via email or connect on socials.
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map(({ href, icon: Icon, label, newTab }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={newTab ? '_blank' : undefined}
                  rel={newTab ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>
            {contact.cvPdfPath && (
              <motion.a
                href={cvUrl}
                download="my-cv.pdf"
                className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:opacity-90 transition-opacity shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500 focus:ring-offset-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FileDown className="w-5 h-5" aria-hidden />
                Download CV
              </motion.a>
            )}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              disabled={formStatus === 'sending'}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {formStatus === 'sending' ? (
                'Sending...'
              ) : formStatus === 'sent' ? (
                'Sent'
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send message
                </>
              )}
            </button>
            {formStatus === 'error' && (
              <p className="text-sm text-red-600 dark:text-red-400">
                Something went wrong. Try emailing directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </SectionReveal>
  )
}
