import React from 'react'
import { motion } from 'framer-motion'
import { systems, System } from '../data/systems'
import { SystemCard } from './SystemCard'

interface SystemsGridProps {
  onSelectSystem?: (system: System) => void
}

export function SystemsGrid({ onSelectSystem }: SystemsGridProps) {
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
    <section id="layers" className="py-20 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-12 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] block"
          >
            SYSTEM ARCHITECTURE / 002
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-[clamp(56px,7vw,104px)] leading-[0.95] text-[var(--almost-black)] uppercase"
          >
            Six systems. <br />
            <span className="italic font-normal">One living city.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[19px] leading-[1.8] text-[var(--almost-black)] font-sans pt-2"
          >
            Under the roads runs water, power, transport, data and waste. Each one only works when the others do.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {systems.map((system) => (
            <SystemCard key={system.id} system={system} onSelect={handleCardClick} />
          ))}
        </div>
      </div>
    </section>
  )
}
