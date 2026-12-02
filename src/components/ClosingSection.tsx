import React from 'react'
import { motion } from 'framer-motion'

export function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[700px] py-24 md:py-16 bg-[var(--electric-blue)] overflow-hidden flex flex-col justify-center px-8 md:px-24 text-[var(--paper-white)]">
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
            That's the 2100 city I imagined, and built. Tell me what you'd add to it.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <a
              href="#layers"
              className="bg-[var(--ivory)] text-[var(--almost-black)] px-8 py-4 text-[13px] font-bold uppercase tracking-wider hover:bg-[var(--paper-white)] transition-colors rounded-none flex items-center space-x-2"
            >
              <span>VIEW THE BUILD</span>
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
        <div className="md:col-span-6 relative h-[450px] overflow-hidden bg-[var(--ivory)] border border-[var(--paper-white)]/20 shadow-2xl">
          <img
            src="/src/assets/images/desktop/closing-plate.webp"
            alt="City Closing Plate"
            loading="lazy"
            width={600}
            height={450}
            className="w-full h-full object-cover"
            style={{
              clipPath: 'inset(0 0 20% 0)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-1/2 h-1/2 border border-[var(--almost-black)]/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
