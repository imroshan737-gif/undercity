import React, { useState, Suspense, lazy } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { IntroSection } from './components/IntroSection'
import { SystemsGrid } from './components/SystemsGrid'
import { CityAtlas } from './components/CityAtlas'
import { ConnectionMap } from './components/ConnectionMap'
import { FailureSimulation } from './components/FailureSimulation'
import { CityTimeline } from './components/CityTimeline'
import { Archive } from './components/Archive'
import { ClosingSection } from './components/ClosingSection'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'
import { CustomCursor } from './components/CustomCursor'
import './styles/globals.css'

const LazyAtlas = lazy(() => import('./components/CityAtlas').then(m => ({ default: m.CityAtlas })))
const LazyConnectionMap = lazy(() => import('./components/ConnectionMap').then(m => ({ default: m.ConnectionMap })))
const LazyFailureSimulation = lazy(() => import('./components/FailureSimulation').then(m => ({ default: m.FailureSimulation })))
const LazyTimeline = lazy(() => import('./components/CityTimeline').then(m => ({ default: m.CityTimeline })))

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="min-h-screen bg-[var(--ivory)] selection:bg-[var(--electric-blue)] selection:text-[var(--paper-white)]">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          <main>
            <Hero />
            <IntroSection />
            <SystemsGrid />
            <Suspense fallback={<div className="h-96" />}>
              <LazyAtlas />
              <LazyConnectionMap />
              <LazyFailureSimulation />
              <LazyTimeline />
            </Suspense>
            <Archive />
            <ClosingSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}

export default App
