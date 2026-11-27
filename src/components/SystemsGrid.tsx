import React from 'react'
import { motion } from 'framer-motion'
import { systems } from '../data/systems'
import { SystemCard } from './SystemCard'

export function SystemsGrid() {
  // Asymmetric col-span sequence per SPEC section 6.1:
  // Row 1: Water (7), Power (5)
  // Row 2: Mobility (5), Connectivity (7)
  // Row 3: Waste (7), Climate (5)
  const colSpans = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-7',
    'md:col-span-5',
  ]

  return (
    <section id="layers" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            SYSTEM ARCHITECTURE / 002
          </span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] text-[var(--almost-black)] uppercase">
            Six systems. <br />
            <span className="italic font-normal">One living city.</span>
          </h2>
          <p className="text-[17px] leading-[1.8] text-[var(--muted-grey)] font-sans pt-2">
            Discover the invisible networks that make modern urban life possible.
          </p>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {systems.map((system, index) => (
            <SystemCard
              key={system.id}
              system={system}
              colSpanClass={colSpans[index] || 'md:col-span-6'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
