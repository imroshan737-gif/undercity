import React from 'react'
import { motion } from 'framer-motion'
import { populationOptions, goalOptions, priorityOptions, type Population, type Goal, type Priority } from '../data/planner'

interface PlannerControlsProps {
  population: Population | null
  goal: Goal | null
  priority: Priority | null
  onPopulationChange: (value: Population) => void
  onGoalChange: (value: Goal) => void
  onPriorityChange: (value: Priority) => void
}

function SegmentedGroup<T extends string>({
  label,
  options,
  selected,
  onChange,
}: {
  label: string
  options: { value: T; label: string; description: string }[]
  selected: T | null
  onChange: (value: T) => void
}) {
  return (
    <div className="w-full">
      <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)] mb-3">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2" role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <motion.button
            key={option.value}
            role="radio"
            aria-checked={selected === option.value}
            onClick={() => onChange(option.value)}
            className={`w-full sm:w-auto relative px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.1em] transition-all duration-300 ease-[0.19,1,0.22,1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--almost-black)] ${selected === option.value
              ? 'bg-[var(--electric-blue)] text-[var(--paper-white)] border-transparent'
              : 'bg-transparent border border-[#FAF8F1]/30 text-[#FAF8F1] hover:border-[#FAF8F1]/60 hover:text-[#FAF8F1]'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: options.indexOf(option) * 0.05 }}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export function PlannerControls({
  population,
  goal,
  priority,
  onPopulationChange,
  onGoalChange,
  onPriorityChange,
}: PlannerControlsProps) {
  return (
    <div className="w-full space-y-6 md:space-y-8">
      <SegmentedGroup
        label="Population"
        options={populationOptions}
        selected={population}
        onChange={onPopulationChange}
      />
      <SegmentedGroup
        label="Goal"
        options={goalOptions}
        selected={goal}
        onChange={onGoalChange}
      />
      <SegmentedGroup
        label="Priority"
        options={priorityOptions}
        selected={priority}
        onChange={onPriorityChange}
      />
    </div>
  )
}