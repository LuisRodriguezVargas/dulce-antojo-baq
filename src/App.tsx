import { useState } from 'react'
import { Lang } from './i18n/translations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import HowToOrder from './components/HowToOrder'
import Events from './components/Events'
import About from './components/About'
import Contact from './components/Contact'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'

export default function App() {
  const [lang, setLang] = useState<Lang>('es')

  return (
    <>
      <Navbar lang={lang} onLangChange={setLang} />
      <main>
        <Hero lang={lang} />
        <Catalog lang={lang} />
        <HowToOrder lang={lang} />
        <Events lang={lang} />
        <Gallery lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFAB lang={lang} />
    </>
  )
}
