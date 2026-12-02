import React from 'react'
import { motion } from 'framer-motion'
import { System } from '../data/systems'

interface SystemCardProps {
  system: System
  onSelect: (system: System) => void
}

function SystemArtwork({ id }: { id: string }) {
  const images: Record<string, string> = {
    water: '/src/assets/images/desktop/card-water.webp',
    power: '/src/assets/images/desktop/card-power.webp',
    mobility: '/src/assets/images/desktop/card-transport.webp',
    connectivity: '/src/assets/images/desktop/card-digital.webp',
    waste: '/src/assets/images/desktop/card-waste.webp',
    climate: '/src/assets/images/desktop/card-climate.webp',
  }

  const src = images[id]

  if (!src) return null

  return (
    <div className="w-full min-h-[280px] overflow-hidden bg-[var(--ivory)] aspect-[16/9] relative">
      <img
        src={src}
        alt={id}
        loading="lazy"
        className="w-full h-full object-cover object-center aspect-[16/9]"
      />
    </div>
  )
}

export function SystemCard({ system, onSelect }: SystemCardProps) {
  return (
    <motion.a
      href={system.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onClick={() => onSelect(system)}
      className="bg-[var(--ivory)] border border-[var(--almost-black)]/15 p-6 md:p-8 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 hover:border-[var(--electric-blue)] cursor-pointer block"
    >
      <div className="flex justify-between items-center mb-6">
        <span className="text-[13px] font-sans font-bold uppercase tracking-[0.2em] text-[#08090C] group-hover:text-[var(--electric-blue)] transition-colors">
          {system.label}
        </span>
        <motion.span
          variants={{ hover: { x: 4, y: -4 } }}
          className="text-lg font-bold text-[#08090C] group-hover:text-[var(--electric-blue)]"
        >
          ↗
        </motion.span>
      </div>

      <div className="my-4 flex-1">
        <SystemArtwork id={system.id} />
      </div>

      <div className="space-y-3 mt-4">
        <h3 className="font-serif text-2xl md:text-3xl text-[#08090C] group-hover:text-[var(--electric-blue)] transition-colors">
          "{system.headline}"
        </h3>
        <p className="text-[17px] leading-relaxed text-[#08090C] font-sans">
          {system.description}
        </p>
      </div>

      <div className="mt-6">
        <span className="inline-flex items-center text-[14px] font-bold uppercase tracking-wider text-[var(--electric-blue)] group-hover:text-[#08090C] transition-colors">
          Read the report ↗
        </span>
      </div>

      <div
        className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: system.color }}
      />
    </motion.a>
  )
}
