import { useEffect, useRef } from 'react'
import { Lang, translations } from '../i18n/translations'
import './Catalog.css'

interface CatalogProps { lang: Lang }

const WA_URL = 'https://wa.me/573006922774?text=Hola%20Dulce%20Antojo!%20Me%20gustar%C3%ADa%20hacer%20un%20pedido%20%F0%9F%8E%82'

const cardImages = [
  '/assets/cat-custom.jpg',
  '/assets/cat-mesa.jpg',
  '/assets/cat-kids.jpg',
  '/assets/event-wedding.jpg',
  '/assets/gallery-07.jpg',
  '/assets/gallery-08.jpg',
]

const cardEmojis = ['🎂', '🍰', '🎈', '💍', '🧁', '🎁']

export default function Catalog({ lang }: CatalogProps) {
  const t = translations[lang].catalog
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('visible')
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="catalogo" className="section catalog-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">{t.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="catalog-grid">
          {t.cards.map((card, i) => (
            <a
              key={i}
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`catalog-card reveal reveal-delay-${i + 1}`}
            >
              <div className="card-img-wrap">
                <img
                  src={cardImages[i]}
                  alt={card.name}
                  className="card-img"
                  onError={(e) => {
                    const img = e.currentTarget
                    img.style.display = 'none'
                    img.nextElementSibling?.removeAttribute('hidden')
                  }}
                />
                <div className="card-img-fallback" hidden>
                  <span className="card-emoji">{cardEmojis[i]}</span>
                </div>
                <div className="card-overlay" />
                <span className="card-tag">{card.tag}</span>
              </div>

              <div className="card-body">
                <h3 className="card-title">{card.name}</h3>
                <p className="card-desc">{card.desc}</p>
                <span className="card-inquire">
                  {t.inquire}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
