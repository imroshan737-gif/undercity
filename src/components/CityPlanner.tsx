import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { PlannerControls } from './PlannerControls'
import { PlannerScene } from './PlannerScene'
import { defaultPopulation, defaultGoal, defaultPriority, type Population, type Goal, type Priority, getWeakPoint } from '../data/planner'

function getSummary(population: Population | null, goal: Goal | null, priority: Priority | null): string {
  if (!population || !goal || !priority) return ''
  const goalLabels: Record<Goal, string> = {
    'carbon-neutral': 'Carbon-neutral',
    'water-secure': 'Water-secure',
    'heat-resilient': 'Heat-resilient',
  }
  const priorityLabels: Record<Priority, string> = {
    'fast-transit': 'Fast transit',
    'green-space': 'Green space',
    'cheap-energy': 'Cheap energy',
  }
  return `${population} people · ${goalLabels[goal]} · ${priorityLabels[priority]}`
}

function getGoalLabel(goal: Goal | null): string {
  if (!goal) return ''
  return goal === 'carbon-neutral' ? 'Carbon-neutral' : goal === 'water-secure' ? 'Water-secure' : 'Heat-resilient'
}

function getPriorityLabel(priority: Priority | null): string {
  if (!priority) return ''
  return priority === 'fast-transit' ? 'Fast transit' : priority === 'green-space' ? 'Green space' : 'Cheap energy'
}

function downloadPNG(dataUrl: string, filename: string) {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function CityPlanner() {
  const [population, setPopulation] = useState<Population | null>(defaultPopulation)
  const [goal, setGoal] = useState<Goal | null>(defaultGoal)
  const [priority, setPriority] = useState<Priority | null>(defaultPriority)
  const [isSaving, setIsSaving] = useState(false)

  const plannerRef = useRef<HTMLDivElement>(null)

  const isAllSelected = population !== null && goal !== null && priority !== null

  const resetAll = useCallback(() => {
    setPopulation(null)
    setGoal(null)
    setPriority(null)
  }, [])

  const saveCity = useCallback(async () => {
    if (!plannerRef.current || !isAllSelected || !population || !goal || !priority) return

    setIsSaving(true)

    try {
      const sceneImg = plannerRef.current.querySelector('img')
      if (!sceneImg) return

      // Create a canvas to combine image, readout, and weak point
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const width = 1200
      const sceneHeight = 600
      const readoutHeight = 100
      const weakPointHeight = 160
      const padding = 40
      const totalHeight = sceneHeight + readoutHeight + weakPointHeight + padding * 3

      canvas.width = width + padding * 2
      canvas.height = totalHeight

      // Background
      ctx.fillStyle = '#08090C'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw city image
      await new Promise<void>((resolve) => {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.src = sceneImg.src
        img.onload = () => {
          ctx.drawImage(img, padding, padding, width, sceneHeight)
          resolve()
        }
        img.onerror = () => resolve()
      })

      // Draw readout bar background
      const readoutY = padding + sceneHeight + padding
      ctx.fillStyle = '#08090C'
      ctx.strokeStyle = 'rgba(250, 248, 241, 0.1)'
      ctx.lineWidth = 1
      ctx.fillRect(padding, readoutY, width, readoutHeight)
      ctx.strokeRect(padding, readoutY, width, readoutHeight)

      // Readout text
      ctx.fillStyle = '#FAF8F1'
      ctx.font = '14px "DM Sans", sans-serif'
      ctx.textBaseline = 'middle'

      const tags = [
        { label: 'Population:', value: population, isPrimary: true },
        { label: 'Goal:', value: getGoalLabel(goal), isPrimary: false },
        { label: 'Priority:', value: getPriorityLabel(priority), isPrimary: false },
      ]

      let x = padding + 20
      const y = readoutY + readoutHeight / 2
      tags.forEach((tag) => {
        ctx.fillStyle = '#FAF8F1'
        ctx.fillText(tag.label, x, y)
        x += ctx.measureText(tag.label).width + 8

        if (tag.isPrimary) {
          ctx.fillStyle = '#174BFF'
        } else {
          ctx.fillStyle = 'rgba(250, 248, 241, 0.3)'
        }
        ctx.fillRect(x - 4, y - 14, ctx.measureText(tag.value).width + 16, 28)
        ctx.fillStyle = '#FAF8F1'
        ctx.fillText(tag.value, x + 4, y)
        x += ctx.measureText(tag.value).width + 16 + 16
      })

      // Summary text
      ctx.fillStyle = '#85847F'
      ctx.font = 'bold 14px "DM Sans", sans-serif'
      ctx.fillText(getSummary(population, goal, priority), x, y)

      // Draw weak point card
      const weakPointY = readoutY + readoutHeight + padding
      ctx.strokeStyle = '#FAF8F1'
      ctx.lineWidth = 1
      ctx.strokeRect(padding, weakPointY, width, weakPointHeight)

      // Weak point heading
      ctx.fillStyle = '#FAF8F1'
      ctx.font = 'italic 28px "Instrument Serif", serif'
      ctx.fillText('Your weak point:', padding + 24, weakPointY + 40)

      // Weak point text
      ctx.font = '16px "DM Sans", sans-serif'
      const weakText = getWeakPoint(population, goal, priority)
      ctx.fillText(weakText, padding + 24, weakPointY + 90)

      // Convert to PNG and download
      const dataUrl = canvas.toDataURL('image/png')
      const filename = `undercity-${population}-${goal}-${priority}.png`
      downloadPNG(dataUrl, filename)
    } catch (error) {
      console.error('Failed to save city:', error)
    } finally {
      setIsSaving(false)
    }
  }, [population, goal, priority, isAllSelected])

  const weakPoint = isAllSelected && population && goal && priority ? getWeakPoint(population, goal, priority) : ''

  return (
    <section id="planner" ref={plannerRef} className="py-24 md:py-32 bg-[var(--almost-black)] px-8 md:px-24 border-t border-[var(--almost-black)]/20">
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            CITY PLANNER / 006
          </span>
          <h2 className="font-serif text-[clamp(56px,7vw,104px)] leading-[0.95] text-[var(--paper-white)] uppercase">
            Build a 2100 city.
          </h2>
          <p className="text-base md:text-lg text-[var(--muted-grey)] leading-relaxed max-w-xl">
            Choose a population, a goal and a priority. The image and the weak point update to show what that choice costs.
          </p>
        </div>

        {/* Controls and Scene */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Controls */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <PlannerControls
              population={population}
              goal={goal}
              priority={priority}
              onPopulationChange={setPopulation}
              onGoalChange={setGoal}
              onPriorityChange={setPriority}
            />

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[var(--paper-white)]/10">
              <motion.button
                onClick={saveCity}
                disabled={isSaving || !isAllSelected}
                className="w-full sm:w-auto px-6 py-3 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--paper-white)] bg-[var(--electric-blue)] hover:bg-[var(--deep-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--almost-black)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={isAllSelected ? { scale: 1.02 } : {}}
                whileTap={isAllSelected ? { scale: 0.98 } : {}}
              >
                {isSaving ? 'SAVING…' : 'SAVE THIS CITY ↓'}
              </motion.button>
              <motion.button
                onClick={resetAll}
                className="w-full sm:w-auto px-6 py-3 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--paper-white)] bg-transparent border border-[var(--paper-white)] hover:bg-[var(--paper-white)] hover:text-[var(--almost-black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--almost-black)] transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                RESET
              </motion.button>
            </div>
          </div>

          {/* Scene */}
          <div className="w-full">
            <PlannerScene
              population={population}
              goal={goal}
              priority={priority}
            />
          </div>
        </div>

        {/* Readout Bar */}
        {isAllSelected && population && goal && priority && (
          <motion.div
            className="px-6 py-4 border border-[var(--paper-white)]/10 rounded-none bg-[var(--almost-black)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm md:text-base">
              <div className="flex flex-wrap items-center gap-3 text-[var(--paper-white)]">
                <span className="font-medium">Population:</span>
                <span className="px-3 py-1 bg-[var(--electric-blue)] text-[var(--paper-white)] text-xs uppercase tracking-[0.1em]">
                  {population}
                </span>
                <span className="font-medium">Goal:</span>
                <span className="px-3 py-1 border border-[var(--paper-white)]/30 text-[var(--paper-white)]/80 text-xs uppercase tracking-[0.1em]">
                  {getGoalLabel(goal)}
                </span>
                <span className="font-medium">Priority:</span>
                <span className="px-3 py-1 border border-[var(--paper-white)]/30 text-[var(--paper-white)]/80 text-xs uppercase tracking-[0.1em]">
                  {getPriorityLabel(priority)}
                </span>
              </div>
              <p className="text-[var(--muted-grey)] font-medium">
                {getSummary(population, goal, priority)}
              </p>
            </div>
          </motion.div>
        )}

        {/* Weak Point Card */}
        {isAllSelected && (
          <motion.div
            className="p-6 border border-[#FAF8F1] bg-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            <h3 className="font-serif italic text-2xl md:text-3xl text-[#FAF8F1] mb-3">
              Your city's weak point.
            </h3>
            <p className="text-base md:text-lg text-[#FAF8F1] leading-relaxed max-w-3xl">
              {weakPoint}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}