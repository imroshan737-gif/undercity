import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function DescendTransition({ onComplete }: { onComplete: () => void }) {
  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] bg-[#08090C] flex items-center justify-center"
    >
      {!prefersReducedMotion && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: '100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute left-1/2 w-[2px] bg-[#174BFF]"
        />
      )}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-[#FAF8F1] font-serif italic text-2xl uppercase tracking-widest"
      >
        DESCENDING · 2100
      </motion.div>
    </motion.div>
  )
}
