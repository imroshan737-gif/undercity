import React, { useState } from 'react'
import { systems, System } from '../data/systems'
import { LayerSelector } from './LayerSelector'
import { CityCrossSection } from './CityCrossSection'
import { SystemDetails } from './SystemDetails'
import { PeelSlider } from './PeelSlider'
import { AtlasToolbar } from './AtlasToolbar'

export function CityAtlas() {
  const [selectedSystem, setSelectedSystem] = useState<System | null>(systems[0])
  const [visibleSystems, setVisibleSystems] = useState<Record<string, boolean>>(
    systems.reduce((acc, sys) => ({ ...acc, [sys.id]: true }), {})
  )
  const [peelStage, setPeelStage] = useState(0)

  // Toolbar state
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D')
  const [layerMode, setLayerMode] = useState<'Surface' | 'Underground'>('Underground')
  const [depth, setDepth] = useState(0)

  const handleToggleVisibility = (id: string) => {
    setVisibleSystems((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="atlas" className="py-16 md:py-24 bg-[var(--almost-black)] text-[var(--paper-white)] px-4 md:px-24 overflow-hidden">
      <div className="container mx-auto">
        <div className="mb-12">
          <div className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            INTERACTIVE CITY ATLAS / 001
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl uppercase mt-2">
            Now, look <br />
            <span className="italic font-normal">beneath the surface.</span>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[var(--muted-grey)] max-w-xl mt-4">
            Select a system. Trace its connections. Discover what exists below the city you already know.
          </p>
        </div>

        <div className="border border-[var(--paper-white)]/10">
          <AtlasToolbar
            viewMode={viewMode}
            onToggleView={() => setViewMode(v => v === '2D' ? '3D' : '2D')}
            layerMode={layerMode}
            onToggleLayer={() => setLayerMode(l => l === 'Surface' ? 'Underground' : 'Surface')}
            depth={depth}
            onChangeDepth={setDepth}
            onReset={() => { setViewMode('2D'); setLayerMode('Underground'); setDepth(0); setPeelStage(0) }}
            onFullscreen={() => console.log('Fullscreen requested')}
          />
          <div className="flex flex-col lg:grid lg:grid-cols-12 min-h-[600px]">
            {/* Left Selector: Becomes horizontal touch-friendly on mobile */}
            <div className="w-full lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[var(--paper-white)]/10 overflow-x-auto whitespace-nowrap lg:whitespace-normal">
              <div className="inline-block lg:block min-w-full">
                <LayerSelector
                  selectedSystem={selectedSystem}
                  visibleSystems={visibleSystems}
                  onSelectSystem={setSelectedSystem}
                  onToggleVisibility={handleToggleVisibility}
                />
              </div>
            </div>
            {/* Centre Visual & Peel Slider */}
            <div className="lg:col-span-6 bg-[#FAF8F1]/5 p-4 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[var(--paper-white)]/10">
              <div className="w-full h-[300px] md:h-[450px]">
                <CityCrossSection
                  visibleSystems={visibleSystems}
                  onSystemSelect={(id) => {
                    const sys = systems.find((s) => s.id === id)
                    if (sys) setSelectedSystem(sys)
                  }}
                  peelStage={peelStage}
                  viewMode={viewMode}
                  layerMode={layerMode}
                  depth={depth}
                />
              </div>
              <div className="w-full mt-6">
                <PeelSlider onStageChange={setPeelStage} />
              </div>
            </div>
            {/* Right Details Panel */}
            <div className="lg:col-span-3">
              <SystemDetails system={selectedSystem} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
