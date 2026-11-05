import { useState } from 'react'
import { usePortfolio } from '@/context/PortfolioContext'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

export default function ContactPage() {
  const { data } = usePortfolio()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSubmitting(true)
    setStatus('')

    try {
      const recipient = data.profile.email
      const subject = encodeURIComponent(form.subject || 'Portfolio inquiry')
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\nProject details:\n${form.message}`
      )

      const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`

      window.location.href = mailtoLink
      setStatus('Your email app is opening with your message ready to send.')
      setForm(initialForm)
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('Something went wrong while preparing your email. Please email me directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="section page-pad page-hero page-contact">
      <div className="container">
        <h1>Let&apos;s build something meaningful</h1>
        <p className="lead">
          I&apos;m available for product engineering, frontend systems, and thoughtful digital products.
        </p>

        <div className="contact-layout">
          <div className="contact-panel">
            <h3>Contact details</h3>
            <div className="contact-detail-list">
              <p>
                <strong>Email:</strong> {data.profile.email}
              </p>
              <p>
                <strong>Phone:</strong> {data.profile.phone}
              </p>
              <p>
                <strong>Location:</strong> {data.profile.location}
              </p>
            </div>
            <div className="availability-badge">Available for select freelance and product work</div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              type="email"
              placeholder="Email address"
            />
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              placeholder="Project or role"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              maxLength={500}
              placeholder="Tell me about your project"
            />
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send message'}
            </button>
            {status && <p className="success-note">{status}</p>}
          </form>
        </div>
      </div>
    </main>
  )
}
