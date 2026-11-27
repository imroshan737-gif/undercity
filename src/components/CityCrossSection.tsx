import React from 'react'
import { motion } from 'framer-motion'

interface CityCrossSectionProps {
  visibleSystems: Record<string, boolean>
  onSystemSelect: (id: string) => void
  peelStage?: number
  viewMode?: '2D' | '3D'
  layerMode?: 'Surface' | 'Underground'
  depth?: number
}

export function CityCrossSection({
  visibleSystems,
  onSystemSelect,
  peelStage = 0,
  viewMode = '2D',
  layerMode = 'Underground',
  depth = 0,
}: CityCrossSectionProps) {
  // Compute opacities base
  const buildingOpacity = layerMode === 'Underground' ? (peelStage >= 1 ? 0.2 : 0.6) : 1
  const undergroundBaseOpacity = layerMode === 'Surface' ? 0.1 : 1

  const getOpacity = (id: string) => {
    if (!visibleSystems[id]) return 0.05
    if (layerMode === 'Surface') return 0.1
    return undergroundBaseOpacity
  }

  // 3D Tilt transformation style
  const tiltStyle =
    viewMode === '3D'
      ? { transform: 'rotateX(25deg) rotateY(-10deg) scale(0.95)', transformOrigin: 'center center' }
      : { transform: 'none' }

  return (
    <div
      className="w-full h-full transition-transform duration-700 ease-out"
      style={tiltStyle}
    >
      <svg viewBox="0 0 1000 600" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Ground & Base */}
        <rect x="0" y="100" width="1000" height="500" fill="#F1EDE2" />
        <line x1="0" y1="100" x2="1000" y2="100" stroke="#08090C" strokeWidth="4" />

        {/* Dynamic Depth Line Indicator */}
        {depth > 0 && (
          <line
            x1="0"
            y1={100 + depth * 4.5}
            x2="1000"
            y2={100 + depth * 4.5}
            stroke="#174BFF"
            strokeWidth="1.5"
            strokeDasharray="6 3"
          />
        )}

        {/* Surface Buildings (translucent on peel/underground mode) */}
        <motion.g animate={{ opacity: buildingOpacity }} transition={{ duration: 0.5 }}>
          <rect x="100" y="20" width="80" height="80" fill="none" stroke="#08090C" strokeWidth="2" />
          <rect x="250" y="40" width="100" height="60" fill="none" stroke="#08090C" strokeWidth="2" />
          <rect x="600" y="10" width="120" height="90" fill="none" stroke="#08090C" strokeWidth="2" />
        </motion.g>

        {/* Infrastructure Groups */}

        {/* Water (#35A9FF) */}
        <motion.g animate={{ opacity: getOpacity('water') }} onClick={() => onSystemSelect('water')} className="cursor-pointer">
          <path d="M0 150 Q 250 150, 500 200 T 1000 150" fill="none" stroke="#35A9FF" strokeWidth="6" />
          <text x="20" y="140" fontSize="12" fill="#35A9FF">WATER</text>
        </motion.g>

        {/* Electricity (#F07838) */}
        <motion.g animate={{ opacity: getOpacity('power') }} onClick={() => onSystemSelect('power')} className="cursor-pointer">
          <path d="M0 250 H 1000" stroke="#F07838" strokeWidth="4" strokeDasharray="10 5" />
          <circle cx="200" cy="250" r="10" fill="#F07838" />
          <text x="20" y="240" fontSize="12" fill="#F07838">POWER</text>
        </motion.g>

        {/* Mobility (#80634C) */}
        <motion.g animate={{ opacity: getOpacity('mobility') }} onClick={() => onSystemSelect('mobility')} className="cursor-pointer">
          <rect x="100" y="300" width="800" height="60" fill="none" stroke="#80634C" strokeWidth="3" />
          <text x="20" y="335" fontSize="12" fill="#80634C">MOBILITY</text>
        </motion.g>

        {/* Connectivity (#35A9FF) */}
        <motion.g animate={{ opacity: getOpacity('connectivity') }} onClick={() => onSystemSelect('connectivity')} className="cursor-pointer">
          <path d="M0 400 L 1000 400" stroke="#35A9FF" strokeWidth="2" />
          <text x="20" y="390" fontSize="12" fill="#35A9FF">DIGITAL</text>
        </motion.g>

        {/* Waste (#789B70) */}
        <motion.g animate={{ opacity: getOpacity('waste') }} onClick={() => onSystemSelect('waste')} className="cursor-pointer">
          <path d="M0 450 Q 500 550, 1000 450" stroke="#789B70" strokeWidth="8" />
          <text x="20" y="440" fontSize="12" fill="#789B70">WASTE</text>
        </motion.g>

        {/* Climate (#F07838) */}
        <motion.g animate={{ opacity: getOpacity('climate') }} onClick={() => onSystemSelect('climate')} className="cursor-pointer">
          <rect x="0" y="550" width="1000" height="50" fill="#F07838" opacity="0.2" />
          <text x="20" y="580" fontSize="12" fill="#F07838">CLIMATE</text>
        </motion.g>
      </svg>
    </div>
  )
}
