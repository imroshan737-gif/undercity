import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 1500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-[var(--ivory)] flex flex-col items-center justify-center space-y-6"
    >
      {/* Animated 3-line layer symbol */}
      <div className="flex flex-col space-y-2">
        <motion.div
          animate={{ scaleX: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-12 h-1 bg-[var(--almost-black)]"
        />
        <motion.div
          animate={{ scaleX: [1, 0.7, 1], opacity: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
          className="w-12 h-1 bg-[var(--electric-blue)]"
        />
        <motion.div
          animate={{ scaleX: [0.7, 1.1, 0.7], opacity: [0.4, 0.9, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut', delay: 0.4 }}
          className="w-12 h-1 bg-[var(--almost-black)]"
        />
      </div>

      <div className="text-center space-y-2">
        <h1 className="font-sans font-bold text-xl tracking-[0.2em] text-[var(--almost-black)] uppercase">
          UNDERCITY
        </h1>
        <p className="font-sans text-[10px] tracking-[0.3em] text-[var(--muted-grey)] uppercase">
          UNVEILING THE HIDDEN WORLD.
        </p>
      </div>
    </motion.div>
  )
}
