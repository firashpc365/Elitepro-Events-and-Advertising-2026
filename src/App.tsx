import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence } from 'framer-motion'
import { I18nProvider } from '@/i18n'
import Cursor from '@/components/Cursor'
import Navbar from '@/components/Navbar'
import Preloader from '@/components/Preloader'
import ScrollProgress from '@/components/ScrollProgress'
import WhatsAppFab from '@/components/WhatsAppFab'
import Hero, { HeroMetrics } from '@/sections/Hero'
import TrustBanner from '@/sections/TrustBanner'
import About from '@/sections/About'
import CapabilitiesPillars from '@/sections/CapabilitiesPillars'
import Services from '@/sections/Services'
import SelectedWorks from '@/sections/SelectedWorks'
import Faq from '@/sections/Faq'
import Locations from '@/sections/Locations'
import RfpWizard from '@/sections/RfpWizard'
import Footer from '@/sections/Footer'

export default function App() {
  const [intro, setIntro] = useState(true)
  const finishIntro = useCallback(() => setIntro(false), [])

  // Lock scrolling while the preloader is up
  useEffect(() => {
    document.documentElement.style.overflow = intro ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [intro])

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Anchor navigation through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const el = document.querySelector(a.getAttribute('href')!)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el as HTMLElement, { offset: -70 })
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <I18nProvider>
      <div className="min-h-screen bg-background text-foreground">
        <AnimatePresence>{intro && <Preloader onDone={finishIntro} />}</AnimatePresence>
        <Cursor />
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <HeroMetrics />
          <TrustBanner />
          <About />
          <CapabilitiesPillars />
          <Services />
          <SelectedWorks />
          <Faq />
          <Locations />
          <RfpWizard />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </I18nProvider>
  )
}
