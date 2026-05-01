import { useEffect, useRef, useState } from 'react'
import { Lang, translations } from '../i18n/translations'
import './Contact.css'

interface ContactProps { lang: Lang }

const WA_URL = 'https://wa.me/573006922774?text=Hola%20Dulce%20Antojo!%20Me%20gustar%C3%ADa%20hacer%20un%20pedido%20%F0%9F%8E%82'
const IG_URL = 'https://instagram.com/dulceantojobaq'

export default function Contact({ lang }: ContactProps) {
  const t = translations[lang].contact
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', event: '', date: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hola Dulce Antojo! 🎂\n\nNombre: ${form.name}\nEmail: ${form.email}\nEvento: ${form.event}\nFecha: ${form.date}\n\nMensaje: ${form.message}`
    )
    window.open(`https://wa.me/573006922774?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contacto" className="section contact-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">{t.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-col reveal">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t.form.name}</label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ej. María García"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{t.form.email}</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t.form.event}</label>
                  <select
                    className="form-input form-select"
                    name="event"
                    value={form.event}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      {lang === 'es' ? 'Selecciona el tipo...' : 'Select type...'}
                    </option>
                    {['Baby Shower', lang === 'es' ? 'Cumpleaños' : 'Birthday', lang === 'es' ? 'Boda' : 'Wedding', lang === 'es' ? 'Grado' : 'Graduation', lang === 'es' ? 'Corporativo' : 'Corporate', lang === 'es' ? 'Otro' : 'Other'].map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t.form.date}</label>
                  <input
                    className="form-input"
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{t.form.message}</label>
                <textarea
                  className="form-input form-textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t.form.message}
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className={`btn-primary contact-submit ${submitted ? 'success' : ''}`}>
                {submitted ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {t.form.success}
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    {t.form.submit}
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="contact-info-col reveal reveal-delay-2">
            <div className="contact-info-card">
              <h3 className="contact-info-title">
                {lang === 'es' ? 'Información de Contacto' : 'Contact Information'}
              </h3>

              <div className="contact-links">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="contact-link wa">
                  <div className="contact-link-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{t.info.whatsapp}</span>
                    <span className="contact-link-value">(300) 692-2774</span>
                  </div>
                </a>

                <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="contact-link ig">
                  <div className="contact-link-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{t.info.instagram}</span>
                    <span className="contact-link-value">@dulceantojobaq</span>
                  </div>
                </a>

                <a href="mailto:contacto@dulceantojo.baq" className="contact-link email">
                  <div className="contact-link-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{t.info.email}</span>
                    <span className="contact-link-value">contacto@dulceantojo.baq</span>
                  </div>
                </a>

                <div className="contact-link location">
                  <div className="contact-link-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{t.info.location}</span>
                    <span className="contact-link-value">Barranquilla, Colombia</span>
                  </div>
                </div>
              </div>

              <div className="contact-hours">
                <p className="hours-label">
                  {lang === 'es' ? '⏰ Horario de atención' : '⏰ Working hours'}
                </p>
                <p className="hours-text">
                  {lang === 'es'
                    ? 'Lun – Sáb: 9:00 am – 7:00 pm'
                    : 'Mon – Sat: 9:00 am – 7:00 pm'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
