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
    <section id="atlas" className="py-24 bg-[var(--almost-black)] text-[var(--paper-white)] px-8 md:px-24">
      <div className="container mx-auto">
        <div className="mb-12">
          <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            INTERACTIVE CITY ATLAS / 001
          </div>
          <h2 className="font-serif text-5xl md:text-7xl uppercase">
            Now, look <br />
            <span className="italic font-normal">beneath the surface.</span>
          </h2>
          <p className="text-[16px] text-[var(--muted-grey)] max-w-xl mt-4">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            <div className="lg:col-span-3 border-r border-[var(--paper-white)]/10">
              <LayerSelector
                selectedSystem={selectedSystem}
                visibleSystems={visibleSystems}
                onSelectSystem={setSelectedSystem}
                onToggleVisibility={handleToggleVisibility}
              />
            </div>
            <div className="lg:col-span-6 bg-[#FAF8F1]/5 p-4 flex flex-col items-center justify-center border-r border-[var(--paper-white)]/10">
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
              <PeelSlider onStageChange={setPeelStage} />
            </div>
            <div className="lg:col-span-3">
              <SystemDetails system={selectedSystem} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
