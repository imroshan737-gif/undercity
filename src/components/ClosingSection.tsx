import React from 'react'
import { motion } from 'framer-motion'

export function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[700px] py-24 bg-[var(--electric-blue)] overflow-hidden flex flex-col justify-center px-8 md:px-24 text-[var(--paper-white)]">
      {/* Background Contour Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="closing-contour" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M0 50 Q 50 20, 100 50 T 200 50" fill="none" stroke="#FAF8F1" strokeWidth="0.8" />
            <path d="M0 100 Q 50 70, 100 100 T 200 100" fill="none" stroke="#FAF8F1" strokeWidth="0.8" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#closing-contour)" />
        </svg>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 items-center z-10 gap-12">
        {/* Left Content */}
        <div className="md:col-span-6 space-y-8">
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--paper-white)] opacity-80">
            CLOSING EXHIBITION / 005
          </span>

          <h2 className="text-[64px] md:text-[90px] leading-[0.9] font-serif uppercase">
            You walk above it. <br />
            <span className="italic font-normal">It works beneath you.</span>
          </h2>

          <p className="text-[17px] leading-[1.8] max-w-md opacity-90 font-sans">
            Every city has a hidden world. Now you know where to look.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <a
              href="#atlas"
              className="bg-[var(--ivory)] text-[var(--almost-black)] px-8 py-4 text-[13px] font-bold uppercase tracking-wider hover:bg-[var(--paper-white)] transition-colors rounded-none flex items-center space-x-2"
            >
              <span>EXPLORE THE UNDERCITY AGAIN</span>
              <span>↗</span>
            </a>

            <button
              onClick={scrollToTop}
              className="text-[var(--paper-white)] text-[13px] font-medium uppercase tracking-wider hover:underline underline-offset-8 transition-all flex items-center space-x-2"
            >
              <span>RETURN TO THE SURFACE</span>
              <span>↑</span>
            </button>
          </div>
        </div>

        {/* Right Engraved City Illustration */}
        <div className="md:col-span-6 relative h-[400px] flex items-center justify-center">
          <svg viewBox="0 0 500 400" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="400" fill="#F1EDE2" />
            {/* City Surface */}
            <rect x="50" y="80" width="80" height="100" fill="none" stroke="#08090C" strokeWidth="2" />
            <rect x="180" y="50" width="120" height="130" fill="none" stroke="#08090C" strokeWidth="2" />
            <rect x="340" y="90" width="90" height="90" fill="none" stroke="#08090C" strokeWidth="2" />
            <line x1="0" y1="180" x2="500" y2="180" stroke="#08090C" strokeWidth="3" />

            {/* Subsurface networks */}
            <path d="M 0 220 H 500" stroke="#1035B9" strokeWidth="4" />
            <path d="M 0 260 H 500" stroke="#1035B9" strokeWidth="2" strokeDasharray="8 4" />
            <rect x="100" y="290" width="300" height="60" fill="none" stroke="#1035B9" strokeWidth="3" />
            <text x="250" y="328" textAnchor="middle" fill="#1035B9" fontSize="12" className="font-sans font-bold uppercase tracking-widest">
              PRIMARY ARTERIAL CORRIDOR
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}
