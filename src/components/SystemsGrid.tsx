import React from 'react'
import { motion } from 'framer-motion'
import { systems, System } from '../data/systems'
import { SystemCard } from './SystemCard'

interface SystemsGridProps {
  onSelectSystem?: (system: System) => void
}

export function SystemsGrid({ onSelectSystem }: SystemsGridProps) {
  const colSpans = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-7',
    'md:col-span-5',
  ]

  const handleCardClick = (system: System) => {
    if (onSelectSystem) {
      onSelectSystem(system)
    }
    const atlasElem = document.getElementById('atlas')
    if (atlasElem) {
      atlasElem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="layers" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] block"
          >
            SYSTEM ARCHITECTURE / 002
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl leading-[0.95] text-[var(--almost-black)] uppercase"
          >
            Six systems. <br />
            <span className="italic font-normal">One living city.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[17px] leading-[1.8] text-[var(--muted-grey)] font-sans pt-2"
          >
            Discover the invisible networks that make modern urban life possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {systems.map((system, index) => (
            <SystemCard
              key={system.id}
              system={system}
              colSpanClass={colSpans[index] || 'md:col-span-6'}
              onSelect={handleCardClick}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
