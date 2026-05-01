import { useEffect, useRef } from 'react'
import { Lang } from '../i18n/translations'
import './Gallery.css'

interface GalleryProps { lang: Lang }

const galleryImages = [
  { src: '/assets/gallery-01.jpg', alt: 'Creación Dulce Antojo BAQ' },
  { src: '/assets/gallery-02.jpg', alt: 'Torta personalizada' },
  { src: '/assets/gallery-03.jpg', alt: 'Mesa de postres' },
  { src: '/assets/gallery-04.jpg', alt: 'Detalle artesanal' },
  { src: '/assets/gallery-05.jpg', alt: 'Torta de celebración' },
  { src: '/assets/gallery-06.jpg', alt: 'Diseño especial' },
  { src: '/assets/gallery-07.jpg', alt: 'Cupcakes y mini postres' },
  { src: '/assets/gallery-08.jpg', alt: 'Caja de postres' },
  { src: '/assets/gallery-09.jpg', alt: 'Creación exclusiva' },
]

export default function Gallery({ lang }: GalleryProps) {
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
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="galeria" className="section gallery-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            {lang === 'es' ? 'Galería' : 'Gallery'}
          </h2>
          <div className="divider" />
          <p className="section-subtitle">
            {lang === 'es'
              ? 'Momentos dulces que hablan por sí solos'
              : 'Sweet moments that speak for themselves'}
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className={`gallery-item reveal reveal-delay-${(i % 6) + 1}`}>
              <img src={img.src} alt={img.alt} className="gallery-img" loading="lazy" />
              <div className="gallery-overlay" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
