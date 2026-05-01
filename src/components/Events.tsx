import { useEffect, useRef } from 'react'
import { Lang, translations } from '../i18n/translations'
import './Events.css'

interface EventsProps { lang: Lang }

const WA_URL = 'https://wa.me/573006922774?text=Hola%20Dulce%20Antojo!%20Me%20gustar%C3%ADa%20hacer%20un%20pedido%20%F0%9F%8E%82'

export default function Events({ lang }: EventsProps) {
  const t = translations[lang].events
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section id="eventos" className="section events-section marble-bg" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">{t.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="events-grid">
          {t.categories.map((cat, i) => (
            <div key={i} className={`event-card reveal reveal-delay-${i + 1}`}>
              <span className="event-icon">{cat.icon}</span>
              <span className="event-name">{cat.name}</span>
            </div>
          ))}
        </div>

        <div className="events-quote reveal">
          <blockquote>
            <p className="quote-text">
              {lang === 'es'
                ? '"Hacemos que cada momento dulce sea inolvidable, desde el primer bocado hasta el último."'
                : '"We make every sweet moment unforgettable, from the first bite to the last."'}
            </p>
            <cite>— Valeria Rodriguez</cite>
          </blockquote>
        </div>

        <div className="events-cta reveal">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
