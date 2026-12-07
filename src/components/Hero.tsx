import React from 'react'
import { motion } from 'framer-motion'

interface HeroProps {
  onLoadComplete?: () => void
  onDescend?: () => void
}

export function Hero({ onLoadComplete, onDescend }: HeroProps) {
  return (
    <section className="relative min-h-[800px] h-[85vh] bg-[var(--electric-blue)] overflow-hidden flex flex-col justify-center px-8 md:px-24 max-md:relative max-md:min-h-[100svh] max-md:overflow-hidden max-md:flex max-md:flex-col max-md:justify-start max-md:pt-16 max-md:pb-10">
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

      {/* Absolute layer covering the hero: object-fit: contain, object-position: bottom, pointer-events-none, z-index: 0, opacity: 0.3 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30 max-md:absolute max-md:inset-0 max-md:w-full max-md:h-full max-md:z-0 max-md:pointer-events-none max-md:opacity-100 max-md:mt-0">
        <img
          src="/hero-city.webp"
          alt=""
          className="w-full h-auto object-contain object-bottom bottom-0 left-0 max-md:w-full max-md:h-full max-md:object-cover max-md:object-bottom"
        />
      </div>

      {/* Wrapper for headline, paragraph, buttons and bottom labels with position relative and z-index 10 */}
      <div className="relative z-10 container mx-auto flex flex-col justify-center h-full max-md:relative max-md:z-10 max-md:h-full">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center h-full">
          {/* Left Column: Content */}
          <div className="md:col-span-7 space-y-10 w-full md:w-auto max-md:relative max-md:z-10 max-md:flex max-md:flex-col max-md:h-full">
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
              className="text-[#FAF8F1] text-[clamp(44px,10vw,52px)] md:text-[clamp(56px,7vw,104px)] leading-[0.88] font-serif uppercase max-md:relative max-md:z-10 max-md:text-[clamp(42px,10vw,50px)] max-md:-translate-x-3 max-md:pr-16"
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
              className="text-[#FAF8F1] text-[18px] md:text-[20px] leading-[1.8] max-w-[440px] max-md:relative max-md:z-10 max-md:bg-[#174BFF]/30 max-md:backdrop-blur-[2px] max-md:rounded-sm max-md:px-3 max-md:py-2 max-md:mt-auto max-md:mb-6"
            >
              Every street sits on top of a network most people never see: pipes, cables, tunnels and drains. I built a 2100 version of that network to show how much depends on it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8 pt-4 w-full sm:w-auto max-md:relative max-md:z-10 max-md:w-full max-md:flex-col max-md:gap-4 max-md:items-stretch"
            >
              <button
                onClick={onDescend}
                className="bg-[#FAF8F1] text-[#08090C] px-10 py-4 text-[15px] font-bold uppercase tracking-wider hover:bg-white transition-all rounded-none flex items-center justify-center space-x-2 w-full sm:w-auto max-md:whitespace-normal max-md:leading-snug max-md:w-full"
              >
                <span className="max-md:inline md:hidden">EXPLORE YOUR CITY ↗</span>
                <span className="hidden md:inline">EXPLORE THE HIDDEN CITY ↗</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom details */}
        <div className="absolute bottom-10 left-0 w-full px-8 md:px-16 flex justify-between items-center text-[#FAF8F1] max-md:hidden">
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
