import { useEffect, useRef, useState } from 'react'
import './Contact.css'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/EbenAbban',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.56 20.45h3.56V9H3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
    ),
  },
  {
    name: 'Twitter / X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20"><path d="M18.24 2h3.52l-7.69 8.79L23 22h-7.08l-5.55-7.26L4.05 22H.52l8.23-9.41L1 2h7.26l5.01 6.55L18.24 2zm-1.23 17.97h1.95L7.08 4h-2.1l12.03 15.97z"/></svg>
    ),
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        e.target.querySelectorAll('.reveal').forEach((el, i) => {
          if (e.isIntersecting) setTimeout(() => el.classList.add('in'), i * 100)
        })
      }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const handleSubmit = e => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => { setStatus('sent'); e.target.reset() }, 1400)
  }

  return (
    <section id="contact" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow reveal">Let&apos;s Talk</p>
        <h2 className="section-title reveal reveal-delay-1">Start a Conversation</h2>

        <div className="contact-grid">
          <div className="contact-left reveal reveal-delay-2">
            <p className="contact-pitch">
              Whether you have a project that needs building, a market you want to
              explore, or just want to connect with someone who lives at the intersection
              of code and capital — reach out.
            </p>

            <div className="contact-info">
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <p className="info-label">Email</p>
                  <a href="mailto:abbaneben07@gmail.com" className="info-value">
                    abbaneben07@gmail.com
                  </a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🎓</span>
                <div>
                  <p className="info-label">University</p>
                  <p className="info-value">KNUST, Kumasi, Ghana</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">💼</span>
                <div>
                  <p className="info-label">Status</p>
                  <p className="info-value" style={{ color: '#4ade80' }}>Open to opportunities</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              {socials.map(s => (
                <a key={s.name} href={s.href} className="social-pill" title={s.name} target="_blank" rel="noreferrer">
                  {s.icon}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form reveal reveal-delay-3" onSubmit={handleSubmit}>
            <div className="field">
              <input id="cf-name"  type="text"  placeholder="Your Name"    required />
            </div>
            <div className="field">
              <input id="cf-email" type="email" placeholder="Your Email"   required />
            </div>
            <div className="field">
              <input id="cf-subj"  type="text"  placeholder="Subject"      required />
            </div>
            <div className="field">
              <textarea id="cf-msg" rows="5" placeholder="Your Message" required />
            </div>
            <button
              type="submit"
              className={`btn-gold submit-btn ${status === 'sending' ? 'loading' : ''}`}
              disabled={status !== 'idle'}
            >
              {status === 'idle'    && <><span>Send Message</span><span className="arrow">→</span></>}
              {status === 'sending' && <span>Sending…</span>}
              {status === 'sent'    && <span>✅ Message Sent!</span>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
