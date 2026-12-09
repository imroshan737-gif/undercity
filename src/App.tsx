import React, { useState, Suspense, lazy } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { IntroSection } from './components/IntroSection'
import { SystemsGrid } from './components/SystemsGrid'
import { CityPlanner } from './components/CityPlanner'
import { CityTimeline } from './components/CityTimeline'
import { Archive } from './components/Archive'
import { ImageSlider } from './components/ImageSlider'
import { ClosingSection } from './components/ClosingSection'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'
import { CustomCursor } from './components/CustomCursor'
import { DescendTransition } from './components/DescendTransition'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { ThemeProvider } from './context/ThemeContext'
import './styles/globals.css'

const LazyConnectionMap = lazy(() => import('./components/ConnectionMap').then(m => ({ default: m.ConnectionMap })))
const LazyTimeline = lazy(() => import('./components/CityTimeline').then(m => ({ default: m.CityTimeline })))

function App() {
  const [loading, setLoading] = useState(true)
  const [isDescending, setIsDescending] = useState(false)

  const triggerDescend = () => {
    if (isDescending) return

    const prefersReducedMotion = typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      const el = document.getElementById('planner')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
      return
    }

    setIsDescending(true)
    setTimeout(() => {
      const el = document.getElementById('planner')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
      setTimeout(() => {
        setIsDescending(false)
      }, 400)
    }, 700)
  }

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--ivory)] dark:bg-[#08090C] selection:bg-[var(--electric-blue)] selection:text-[var(--paper-white)]">
          <AnimatePresence>
            {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
            {isDescending && <DescendTransition onComplete={() => {}} />}
          </AnimatePresence>

          {!loading && (
            <>
              <ScrollProgressBar />
              <CustomCursor />
              <Navbar onDescend={triggerDescend} />
              <main>
                <Hero onDescend={triggerDescend} />
                <IntroSection />
                <SystemsGrid />
                <CityPlanner />
                <Suspense fallback={<div className="h-96" />}>
                  <LazyConnectionMap />
                  <LazyTimeline />
                </Suspense>
                <Archive />
                <ImageSlider />
                <ClosingSection />
              </main>
              <Footer />
            </>
          )}
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}

export default App
