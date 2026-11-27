import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { HeroIllustration } from './HeroIllustration'

interface HeroProps {
  onLoadComplete?: () => void
}

export function Hero({ onLoadComplete }: HeroProps) {
  const illustrationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (illustrationRef.current) {
      gsap.fromTo(
        illustrationRef.current,
        { x: '100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 1.5, ease: 'power4.out', delay: 0.2 }
      )
    }
  }, [])

  return (
    <section className="relative min-h-[800px] h-[85vh] bg-[var(--electric-blue)] overflow-hidden flex flex-col justify-center px-8 md:px-24">
      {/* Background patterns: fine, flowing topographic contour lines (SPEC 4.1) */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="contour" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path
              d="M0 50 Q 50 20, 100 50 T 200 50 M0 100 Q 50 70, 100 100 T 200 100 M0 150 Q 50 120, 100 150 T 200 150"
              fill="none"
              stroke="#F1EDE2"
              strokeWidth="0.8"
            />
            <path
              d="M0 25 Q 75 60, 150 25 T 300 25 M0 125 Q 75 160, 150 125 T 300 125"
              fill="none"
              stroke="#FAF8F1"
              strokeWidth="0.5"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#contour)" />
        </svg>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 items-center z-10">
        {/* Left Column: Content */}
        <div className="md:col-span-5 space-y-10">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="text-[var(--paper-white)] text-[72px] md:text-[108px] leading-[0.88] font-serif uppercase"
          >
            The city <br />
            you see. <br />
            <span className="italic font-normal">
              The city <br />
              you don't.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-[var(--paper-white)] text-[16px] leading-[1.8] max-w-[440px] opacity-80"
          >
            Every street has another world beneath it. Explore the hidden systems,
            connections and infrastructure that keep a city alive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8 pt-4"
          >
            <a
              href="#atlas"
              className="bg-[var(--ivory)] text-[var(--almost-black)] px-10 py-4 text-[13px] font-bold uppercase tracking-wider hover:bg-[var(--paper-white)] transition-all rounded-none flex items-center space-x-2"
            >
              <span>EXPLORE THE HIDDEN CITY</span>
              <span>↗</span>
            </a>
            <a
              href="#discover"
              className="text-[var(--ivory)] text-[13px] font-medium uppercase tracking-wider hover:underline underline-offset-8 transition-all flex items-center space-x-2"
            >
              <span>Discover how it works</span>
              <span>→</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Engraved City Illustration (~55% width, bleeding off edges) */}
        <div className="hidden md:block md:col-span-7 relative h-full overflow-visible">
          <div
            ref={illustrationRef}
            className="absolute -right-20 top-1/2 -translate-y-1/2 w-[110%] max-w-[800px] pointer-events-none"
          >
            <HeroIllustration />
          </div>
        </div>
      </div>

      {/* Bottom details */}
      <div className="absolute bottom-10 left-0 w-full px-8 md:px-16 flex justify-between items-center z-10">
        <div className="w-1/3 h-[1px] bg-[var(--paper-white)]/20 hidden md:block"></div>
        <div className="text-[10px] text-[var(--paper-white)] uppercase tracking-[0.2em] font-medium opacity-60">
          A WORLD BENEATH EVERY STREET
        </div>
        <div className="text-[10px] text-[var(--paper-white)] uppercase tracking-[0.2em] font-medium opacity-60 flex items-center space-x-2 animate-bounce">
          <span>SCROLL TO DESCEND</span>
          <span>↓</span>
        </div>
        <div className="w-1/3 h-[1px] bg-[var(--paper-white)]/20 hidden md:block"></div>
      </div>
    </section>
  )
}
