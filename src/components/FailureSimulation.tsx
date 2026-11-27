import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { scenarios, Scenario } from '../data/scenarios'

export function FailureSimulation() {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null)

  return (
    <section id="simulation" className="py-24 bg-[#08090C] text-[#FAF8F1] px-8 md:px-24 border-t border-[#FAF8F1]/10">
      <div className="container mx-auto">
        <div className="mb-16 max-w-2xl">
          <h2 className="font-serif text-5xl md:text-7xl uppercase mb-6">
            One failure. <br />
            <span className="italic font-normal">A thousand consequences.</span>
          </h2>
          <p className="text-[16px] text-[#85847F] leading-[1.8]">
            Every connection creates a dependency. When one system fails, others can feel the impact.
            This is a simplified educational simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-4">
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveScenario(s)}
                className={`w-full text-left p-6 border transition-all ${
                  activeScenario?.id === s.id
                    ? 'bg-[#174BFF] border-[#174BFF] text-[#FAF8F1]'
                    : 'border-[#FAF8F1]/20 hover:border-[#174BFF] text-[#FAF8F1]/70'
                }`}
              >
                <span className="text-[10px] uppercase tracking-widest font-bold">
                  {s.id.split('-')[0].toUpperCase()} / {s.title}
                </span>
              </button>
            ))}
          </div>

          {/* Simulation Visual */}
          <div className="lg:col-span-8 bg-[#FAF8F1]/5 border border-[#FAF8F1]/10 p-12 flex flex-col items-center justify-center relative min-h-[400px]">
            {activeScenario ? (
              <div className="w-full h-full space-y-8">
                <div className="flex justify-between items-start border-b border-[#FAF8F1]/20 pb-6">
                  <div>
                    <h3 className="text-2xl font-serif uppercase tracking-wide text-[#F07838]">{activeScenario.title}</h3>
                    <p className="text-sm opacity-60 mt-2">{activeScenario.description}</p>
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] bg-[#F07838]/20 text-[#F07838] px-3 py-1 border border-[#F07838]/30">
                    Active Alert
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#85847F]">Affected Infrastructure</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeScenario.affectedNodes.map(node => (
                        <span key={node} className="px-3 py-1 bg-[#F07838]/10 border border-[#F07838]/30 text-[#F07838] text-xs font-bold uppercase">
                          {node}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#85847F]">Cascading Impacts</h4>
                    <ul className="list-disc list-inside text-sm text-[#FAF8F1]/80 space-y-2">
                      {activeScenario.impacts.map((impact, i) => (
                        <li key={i}>{impact}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Animated Simulation Line */}
                <div className="relative h-20 flex items-center">
                   <motion.div
                     className="w-full h-1 bg-[#174BFF]/30"
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                   />
                   <motion.div
                     className="absolute w-4 h-4 bg-[#F07838] rounded-full"
                     animate={{ x: [0, 500, 0] }}
                     transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                   />
                </div>
              </div>
            ) : (
              <div className="text-[#85847F] text-center">
                Select a scenario to start the failure simulation
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
