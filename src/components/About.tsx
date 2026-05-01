import { useEffect, useRef } from 'react'
import { Lang, translations } from '../i18n/translations'
import './About.css'

interface AboutProps { lang: Lang }

export default function About({ lang }: AboutProps) {
  const t = translations[lang].about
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
    <section id="nosotros" className="section about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image-col reveal">
            <div className="about-img-wrap">
              <img
                src="/assets/hero-cake.jpg"
                alt="Valeria Rodriguez — Dulce Antojo BAQ"
                className="about-img"
                onError={(e) => {
                  const img = e.currentTarget
                  img.style.display = 'none'
                  img.nextElementSibling?.removeAttribute('hidden')
                }}
              />
              <div className="about-img-fallback" hidden>
                <span className="about-emoji">👩‍🍳</span>
                <span className="about-placeholder-name">Valeria Rodriguez</span>
              </div>
              <div className="about-img-badge">
                <span>🎂</span>
                <span>{lang === 'es' ? 'Con amor desde BAQ' : 'Made with love from BAQ'}</span>
              </div>
            </div>
          </div>

          <div className="about-text-col">
            <div className="section-header reveal" style={{ textAlign: 'left' }}>
              <h2 className="section-title">{t.title}</h2>
              <div className="divider" style={{ margin: '1rem 0 0' }} />
              <p className="section-subtitle" style={{ marginTop: '0.75rem' }}>{t.subtitle}</p>
            </div>

            <p className="about-body reveal reveal-delay-2">{t.body1}</p>
            <p className="about-body reveal reveal-delay-3">{t.body2}</p>

            <div className="about-values reveal reveal-delay-4">
              {t.values.map((v, i) => (
                <div key={i} className="value-item">
                  <div className="value-dot" />
                  <div>
                    <h4 className="value-title">{v.title}</h4>
                    <p className="value-desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
