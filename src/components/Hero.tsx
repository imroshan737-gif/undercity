import React from 'react'
import { motion } from 'framer-motion'

interface HeroProps {
  onLoadComplete?: () => void
}

export function Hero({ onLoadComplete }: HeroProps) {
  return (
    <section className="relative min-h-[800px] h-[85vh] bg-[var(--electric-blue)] overflow-hidden flex flex-col justify-center px-8 md:px-24">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="contour" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path
              d="M0 50 Q 50 20, 100 50 T 200 50 M0 100 Q 50 70, 100 100 T 200 100 M0 150 Q 50 120, 100 150 T 200 150"
              fill="none"
              stroke="#FAF8F1"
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

      {/* Absolute layer covering the hero: object-fit: cover, object-position: bottom right, pointer-events-none, z-index: 0, opacity: 0.3 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30">
        <img
          src="/src/assets/images/desktop/hero-city.webp"
          alt=""
          className="w-full h-full object-cover object-bottom right-0"
        />
      </div>

      {/* Wrapper for headline, paragraph, buttons and bottom labels with position relative and z-index 10 */}
      <div className="relative z-10 container mx-auto flex flex-col justify-center h-full">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Left Column: Content */}
          <div className="md:col-span-7 space-y-10">
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
              className="text-[#FAF8F1] text-[clamp(56px,7vw,104px)] leading-[0.88] font-serif uppercase"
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
              className="text-[#FAF8F1] text-[18px] md:text-[20px] leading-[1.8] max-w-[440px]"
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
                className="bg-[#FAF8F1] text-[#08090C] px-10 py-4 text-[15px] font-bold uppercase tracking-wider hover:bg-white transition-all rounded-none flex items-center space-x-2"
              >
                <span>EXPLORE THE HIDDEN CITY</span>
                <span>↗</span>
              </a>
              <a
                href="#discover"
                className="text-[#FAF8F1] text-[15px] font-medium uppercase tracking-wider hover:underline underline-offset-8 transition-all flex items-center space-x-2"
              >
                <span>Discover how it works</span>
                <span>→</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom details */}
        <div className="absolute bottom-10 left-0 w-full px-8 md:px-16 flex justify-between items-center text-[#FAF8F1]">
          <div className="w-1/3 h-[1px] bg-[#FAF8F1]/40 hidden md:block"></div>
          <div className="text-[13px] uppercase tracking-[0.2em] font-medium">
            A WORLD BENEATH EVERY STREET
          </div>
          <div className="text-[13px] uppercase tracking-[0.2em] font-medium flex items-center space-x-2 animate-bounce">
            <span>SCROLL TO DESCEND</span>
            <span>↓</span>
          </div>
          <div className="w-1/3 h-[1px] bg-[#FAF8F1]/40 hidden md:block"></div>
        </div>
      </div>
    </section>
  )
}
