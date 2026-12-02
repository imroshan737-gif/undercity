import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TimePoint {
  id: string
  label: string
  time: string
  description: string
  indicators: { label: string; value: string }[]
  bgColor: string
  image: string
}

const timePoints: TimePoint[] = [
  {
    id: 'morning',
    label: 'THE CITY WAKES',
    time: '06:00',
    description: 'Infrastructure systems ramp up to meet the early morning demand as the city transitions from rest to activity.',
    indicators: [{ label: 'TRANSPORT', value: '45%' }, { label: 'ENERGY', value: '30%' }, { label: 'NETWORK', value: '20%' }],
    bgColor: '#F1EDE2',
    image: '/src/assets/images/desktop/timeline-0600.webp',
  },
  {
    id: 'noon',
    label: 'PEAK ACTIVITY',
    time: '12:00',
    description: 'High consumption across all utility grids. Infrastructure systems operate at sustained high efficiency levels.',
    indicators: [{ label: 'TRANSPORT', value: '80%' }, { label: 'ENERGY', value: '95%' }, { label: 'NETWORK', value: '85%' }],
    bgColor: '#D9D3C2',
    image: '/src/assets/images/desktop/timeline-1200.webp',
  },
  {
    id: 'rush',
    label: 'RUSH HOUR',
    time: '18:00',
    description: 'Movement intensifies. Transport networks face maximum demand and power consumption shifts significantly.',
    indicators: [{ label: 'TRANSPORT', value: '100%' }, { label: 'ENERGY', value: '85%' }, { label: 'NETWORK', value: '90%' }],
    bgColor: '#A69E8C',
    image: '/src/assets/images/desktop/timeline-1800.webp',
  },
  {
    id: 'night',
    label: 'AFTER DARK',
    time: '00:00',
    description: 'Demand drops to a baseline. Underground maintenance and automated background processes take over.',
    indicators: [{ label: 'TRANSPORT', value: '10%' }, { label: 'ENERGY', value: '40%' }, { label: 'NETWORK', value: '50%' }],
    bgColor: '#08090C',
    image: '/src/assets/images/desktop/timeline-0000.webp',
  },
]

export function CityTimeline() {
  const [activeTime, setActiveTime] = useState<TimePoint>(timePoints[0])

  return (
    <section id="timeline" className="py-24 md:py-16 transition-colors duration-1000" style={{ backgroundColor: activeTime.bgColor }}>
      <div className="container mx-auto px-8 md:px-24">
        <div className="max-w-2xl mb-16">
          <h2 className={`font-serif text-5xl md:text-7xl uppercase mb-6 ${activeTime.id === 'night' ? 'text-[#FAF8F1]' : 'text-[#08090C]'}`}>
            24 hours. <br />
            <span className="italic font-normal">A world that never stops.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Timeline Controls */}
          <div className="md:col-span-4 flex flex-col gap-4">
            {timePoints.map((tp) => (
              <button
                key={tp.id}
                onClick={() => setActiveTime(tp)}
                className={`p-6 border text-left transition-all ${
                  activeTime.id === tp.id
                    ? 'bg-[#174BFF] border-[#174BFF] text-[#FAF8F1]'
                    : activeTime.id === 'night' ? 'border-[#FAF8F1]/20 text-[#FAF8F1]/60' : 'border-[#08090C]/20 text-[#08090C]/60'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-widest">{tp.time}</div>
                <div className="text-xl font-serif mt-2">{tp.label}</div>
              </button>
            ))}
          </div>

          {/* Details & Image */}
          <div className="md:col-span-8 flex flex-col gap-8">
            <div className="h-64 w-full overflow-hidden border border-black/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTime.id}
                  src={activeTime.image}
                  alt={activeTime.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={800}
                  height={400}
                />
              </AnimatePresence>
            </div>

            <div className={`p-12 border ${activeTime.id === 'night' ? 'border-[#FAF8F1]/20 text-[#FAF8F1]' : 'border-[#08090C]/20 text-[#08090C]'}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTime.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="text-[11px] font-bold uppercase tracking-widest opacity-60">{activeTime.time} / {activeTime.label}</div>
                  <p className="text-lg leading-relaxed">{activeTime.description}</p>
                  <div className="grid grid-cols-3 gap-8 pt-8 border-t border-current opacity-30">
                    {activeTime.indicators.map(ind => (
                      <div key={ind.label}>
                        <div className="text-[28px] font-serif mb-1">{ind.value}</div>
                        <div className="text-[9px] uppercase tracking-widest">{ind.label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
