import React from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollProgress } from '../hooks/useScrollProgress'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })
  const progressPercent = useScrollProgress()
  const showBackToTop = progressPercent > 12

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Top 2px spring-damped reading progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--electric-blue)] dark:bg-[var(--water-blue)] origin-left z-[60] pointer-events-none"
        style={{ scaleX }}
      />

      {/* Smooth floating Back-to-Top & Depth Indicator */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 bg-[var(--almost-black)]/90 dark:bg-[#141821]/95 text-[#FAF8F1] border border-[#FAF8F1]/20 backdrop-blur-md text-[11px] font-bold uppercase tracking-[0.18em] shadow-lg hover:border-[var(--electric-blue)] dark:hover:border-[var(--water-blue)] transition-colors rounded-none"
          >
            <span className="text-[var(--water-blue)] tabular-nums">
              {Number.isFinite(progressPercent) ? `${Math.min(100, Math.max(0, progressPercent))}%` : '0%'}
            </span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={2} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
