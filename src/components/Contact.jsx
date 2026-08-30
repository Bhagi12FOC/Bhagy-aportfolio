import { useState } from 'react'
import { Send, Mail, MapPin, ShieldCheck } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { socialLinks } from '../data/social'

const initialForm = { name: '', email: '', subject: '', message: '' }

/**
 * Isolated form-submission handler.
 * Currently opens the visitor's email client with a pre-filled mailto link
 * since no backend is provided. To use a service such as EmailJS or
 * Formspree instead, replace the body of this function with that service's
 * API call — the calling component does not need to change.
 */
function submitContactForm(data) {
  const subject = encodeURIComponent(data.subject || 'Portfolio Contact')
  const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)
  window.location.href = `mailto:rmbhagyabandara2005@gmail.com?subject=${subject}&body=${body}`
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim()) nextErrors.message = 'Please write a message.'
    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setStatus(null)
      return
    }

    submitContactForm(form)
    setStatus('Your email client should now open with this message ready to send.')
    setForm(initialForm)
  }

  const inputClasses =
    'w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-purple-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400'

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-content px-5 sm:px-8">
        <SectionTitle
          label="Let's Connect"
          heading="Have a project or opportunity in mind?"
          center
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-slate-400">
          I am open to academic collaboration, engineering projects, leadership opportunities,
          and conversations about technology and innovation.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-[#081225] p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClasses}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className={inputClasses}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1 text-xs text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClasses} resize-none`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              Send Message
              <Send size={16} aria-hidden="true" />
            </button>

            {status && (
              <p role="status" className="mt-4 text-sm text-green-400">
                {status}
              </p>
            )}
          </form>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-[#081225] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600">
                  <ShieldCheck size={20} className="text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-50">
                    RM Bhagya Pahansara Sadip Bandara
                  </p>
                  <p className="text-xs text-slate-400">Officer Cadet – Intake 43</p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                General Sir John Kotelawala Defence University
                <br />
                Rathmalana, Sri Lanka
              </p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                <a
                  href="mailto:rmbhagyabandara2005@gmail.com"
                  className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
                >
                  <Mail size={15} className="text-purple-400" aria-hidden="true" />
                  rmbhagyabandara2005@gmail.com
                </a>
                <p className="flex items-center gap-2 text-sm text-slate-300">
                  <MapPin size={15} className="text-purple-400" aria-hidden="true" />
                  Rathmalana, Sri Lanka
                </p>
              </div>

              {/* TODO: replace every href "#" in src/data/social.js with real profile URLs */}
              <div className="mt-6 flex gap-3 border-t border-white/10 pt-5">
                {socialLinks.map(({ name, Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-purple-400/50 hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
