import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { type Population, type Goal, type Priority } from '../data/planner'

interface PlannerSceneProps {
  population: Population | null
  goal: Goal | null
  priority: Priority | null
}

export function PlannerScene({ population, goal, priority }: PlannerSceneProps) {
  const [hasError, setHasError] = useState(false)

  // Map values to filename slugs
  const popMap: Record<Population, string> = { '2M': '2m', '8M': '8m', '20M': '20m' }
  const goalMap: Record<Goal, string> = { 'carbon-neutral': 'carbon', 'water-secure': 'water', 'heat-resilient': 'heat' }
  const priorityMap: Record<Priority, string> = { 'fast-transit': 'transit', 'green-space': 'green', 'cheap-energy': 'energy' }

  const isAllSelected = population !== null && goal !== null && priority !== null

  const pop = population ? popMap[population] : ''
  const goalSlug = goal ? goalMap[goal] : ''
  const prio = priority ? priorityMap[priority] : ''

  const path = `/planner-${pop}-${goalSlug}-${prio}.webp`

  // Reset error state when path changes
  useEffect(() => {
    setHasError(false)
  }, [path])

  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!isAllSelected) {
    return (
      <div className="relative w-full aspect-[2/1] bg-[#1A1D24] border border-[#FAF8F1]/10 flex items-center justify-center p-8 text-center">
        <span className="text-[#FAF8F1] font-serif italic text-xl md:text-2xl">
          Choose all three to build your city
        </span>
      </div>
    )
  }

  return (
    <div className="relative w-full aspect-[2/1] bg-[#1A1D24] border border-[#FAF8F1]/10 flex items-center justify-center overflow-hidden">
      {!hasError ? (
        <motion.img
          key={path}
          src={path}
          alt={`2100 city, ${population}, ${goal}, ${priority}`}
          loading="lazy"
          className="w-full h-auto"
          onError={() => setHasError(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            ease: "easeInOut"
          }}
        />
      ) : (
        <motion.div
          key="error"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#FAF8F1] font-serif italic text-xl md:text-2xl"
        >
          Image coming soon
        </motion.div>
      )}
    </div>
  )
}