import React from 'react'
import { motion } from 'framer-motion'
import { System } from '../data/systems'

interface SystemCardProps {
  system: System
  colSpanClass: string
}

function SystemArtwork({ id, color }: { id: string; color: string }) {
  switch (id) {
    case 'water':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48 stroke-current" fill="none">
          <path d="M 20 100 Q 100 40, 200 100 T 380 100" stroke="#1035B9" strokeWidth="4" />
          <path d="M 20 120 Q 100 60, 200 120 T 380 120" stroke={color} strokeWidth="6" strokeDasharray="12 6" />
          <circle cx="200" cy="110" r="18" stroke="#08090C" strokeWidth="2" fill="#F1EDE2" />
          <circle cx="200" cy="110" r="6" fill={color} />
          <line x1="50" y1="20" x2="50" y2="180" stroke="#85847F" strokeWidth="0.5" strokeDasharray="4 4" />
          <line x1="350" y1="20" x2="350" y2="180" stroke="#85847F" strokeWidth="0.5" strokeDasharray="4 4" />
        </svg>
      )
    case 'power':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48">
          <path d="M 40 160 L 120 40 L 200 160 L 280 40 L 360 160" fill="none" stroke="#1035B9" strokeWidth="2" />
          <circle cx="120" cy="40" r="8" fill={color} className="animate-pulse" />
          <circle cx="280" cy="40" r="8" fill={color} className="animate-pulse" />
          <line x1="40" y1="100" x2="360" y2="100" stroke={color} strokeWidth="2" strokeDasharray="8 4" />
          <rect x="180" y="80" width="40" height="40" fill="none" stroke="#08090C" strokeWidth="2" />
        </svg>
      )
    case 'mobility':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48">
          <rect x="40" y="60" width="320" height="80" rx="4" fill="none" stroke="#08090C" strokeWidth="3" />
          <line x1="40" y1="140" x2="360" y2="140" stroke="#1035B9" strokeWidth="4" />
          <motion.rect
            x="60"
            y="80"
            width="90"
            height="40"
            fill={color}
            initial={{ x: 0 }}
            whileHover={{ x: 180 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
          />
          <circle cx="90" cy="100" r="4" fill="#FAF8F1" />
          <circle cx="120" cy="100" r="4" fill="#FAF8F1" />
        </svg>
      )
    case 'connectivity':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48">
          <path d="M 30 100 C 100 20, 150 180, 220 100 S 320 20, 370 100" fill="none" stroke="#1035B9" strokeWidth="2" />
          <path d="M 30 100 C 100 180, 150 20, 220 100 S 320 180, 370 100" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="220" cy="100" r="10" fill={color} />
          <circle cx="125" cy="100" r="6" fill="#1035B9" />
          <circle cx="315" cy="100" r="6" fill="#1035B9" />
        </svg>
      )
    case 'waste':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48">
          <path d="M 40 40 L 40 140 Q 40 170, 70 170 L 330 170 Q 360 170, 360 140 L 360 40" fill="none" stroke="#08090C" strokeWidth="3" />
          <path d="M 80 60 L 80 130 L 320 130 L 320 60" fill="none" stroke={color} strokeWidth="4" strokeDasharray="10 5" />
          <circle cx="200" cy="130" r="12" fill={color} />
        </svg>
      )
    case 'climate':
      return (
        <svg viewBox="0 0 400 200" className="w-full h-48">
          <rect x="40" y="30" width="320" height="25" fill="#80634C" opacity="0.4" />
          <rect x="40" y="60" width="320" height="35" fill="#1035B9" opacity="0.2" />
          <rect x="40" y="100" width="320" height="45" fill={color} opacity="0.3" />
          <rect x="40" y="150" width="320" height="25" fill="#08090C" opacity="0.6" />
          <path d="M 40 40 Q 200 180, 360 40" fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 4" />
        </svg>
      )
    default:
      return null
  }
}

export function SystemCard({ system, colSpanClass }: SystemCardProps) {
  return (
    <motion.a
      href="#atlas"
      whileHover="hover"
      className={`${colSpanClass} bg-[var(--ivory)] border border-[var(--almost-black)]/15 p-8 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 hover:border-[var(--electric-blue)]`}
    >
      {/* Top Label & Arrow */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)] group-hover:text-[var(--electric-blue)] transition-colors">
          {system.label}
        </span>
        <motion.span
          variants={{ hover: { x: 4, y: -4 } }}
          transition={{ duration: 0.2 }}
          className="text-lg font-bold text-[var(--almost-black)] group-hover:text-[var(--electric-blue)]"
        >
          ↗
        </motion.span>
      </div>

      {/* Artwork Region */}
      <div className="my-4 py-4 border-y border-[var(--almost-black)]/5 group-hover:border-[var(--electric-blue)]/20 transition-colors">
        <motion.div
          variants={{ hover: { scale: 1.03 } }}
          transition={{ duration: 0.3 }}
        >
          <SystemArtwork id={system.id} color={system.color} />
        </motion.div>
      </div>

      {/* Content Area */}
      <div className="space-y-3 mt-4">
        <h3 className="font-serif text-2xl md:text-3xl text-[var(--almost-black)] group-hover:text-[var(--electric-blue)] transition-colors">
          "{system.headline}"
        </h3>
        <p className="text-[14px] leading-relaxed text-[var(--muted-grey)] font-sans">
          {system.description}
        </p>
      </div>

      {/* Subtle indicator accent line on bottom */}
      <div
        className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: system.color }}
      />
    </motion.a>
  )
}
