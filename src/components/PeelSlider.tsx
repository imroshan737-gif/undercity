import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface PeelSliderProps {
  onStageChange: (stage: number) => void
}

export function PeelSlider({ onStageChange }: PeelSliderProps) {
  const stages = ['SURFACE', 'SUBSURFACE', 'NETWORKS', 'DEEP INFRASTRUCTURE']
  const [activeStage, setActiveStage] = useState(0)

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value)
    setActiveStage(val)
    onStageChange(val)
  }

  return (
    <div className="w-full mt-12 bg-[var(--almost-black)] border border-[var(--paper-white)]/10 p-8">
      <div className="mb-6">
        <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] block mb-4">
          PEEL BACK THE CITY
        </label>
        <input
          type="range"
          min="0"
          max="3"
          step="1"
          value={activeStage}
          onChange={handleSliderChange}
          className="w-full h-2 bg-[var(--paper-white)]/20 appearance-none cursor-pointer accent-[var(--electric-blue)]"
        />
      </div>

      <div className="flex justify-between text-[10px] uppercase tracking-widest text-[var(--muted-grey)]">
        {stages.map((stage, idx) => (
          <span
            key={stage}
            className={`transition-colors ${idx === activeStage ? 'text-[var(--paper-white)]' : ''}`}
          >
            {stage}
          </span>
        ))}
      </div>
    </div>
  )
}
