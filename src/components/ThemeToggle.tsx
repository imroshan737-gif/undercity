import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

interface ThemeToggleProps {
  variant?: 'default' | 'overlay'
  className?: string
}

export function ThemeToggle({ variant = 'default', className = '' }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme()

  const baseStyles =
    variant === 'overlay'
      ? 'border-[var(--paper-white)]/30 text-[var(--paper-white)] hover:border-[var(--water-blue)] hover:text-[var(--water-blue)]'
      : 'border-[var(--almost-black)]/20 text-[var(--almost-black)] hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] dark:border-[#FAF8F1]/25 dark:text-[#FAF8F1] dark:hover:border-[var(--water-blue)] dark:hover:text-[var(--water-blue)]'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 px-3 py-2 border text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-blue)] ${baseStyles} ${className}`}
    >
      <span className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ y: 8, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -8, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <Sun className="w-3.5 h-3.5" strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ y: 8, opacity: 0, rotate: 45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -8, opacity: 0, rotate: -45 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <Moon className="w-3.5 h-3.5" strokeWidth={2} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>{isDark ? 'LIGHT' : 'DARK'}</span>
    </motion.button>
  )
}
