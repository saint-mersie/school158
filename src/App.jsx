import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import GagarinBio from './components/GagarinBio.jsx'
import Intro from './components/Intro.jsx'
import CardsSection from './components/CardsSection.jsx'
import HistoricalBanner from './components/HistoricalBanner.jsx'
import MissionDetails from './components/MissionDetails.jsx'
import Timeline from './components/Timeline.jsx'
import QuoteSection from './components/QuoteSection.jsx'
import LegacySection from './components/LegacySection.jsx'
import GallerySection from './components/GallerySection.jsx'
import ArtifactsSection from './components/ArtifactsSection.jsx'
import FactsSection from './components/FactsSection.jsx'
import GagarinUzbekistanSection from './components/GagarinUzbekistanSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
    } catch {
      // ignore
    }

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [])

  return (
    <div className="min-h-dvh bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))]">
      <Header />

      <main>
        <Hero />

        <section className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-24 left-0 right-0 h-40 bg-gradient-to-b from-black/0 via-[rgb(var(--color-background))] to-[rgb(var(--color-background))]" />
          </div>

          <GagarinBio />
          <Intro />
          <CardsSection />
          <MissionDetails />
          <HistoricalBanner />
          <Timeline />
          <QuoteSection />
          <FactsSection />
          <LegacySection />
          <GagarinUzbekistanSection />
          <GallerySection />
          <ArtifactsSection />
        </section>
      </main>

      <Footer />
    </div>
  )
}

