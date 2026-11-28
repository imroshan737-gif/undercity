import React from 'react'
import { Droplet, Zap, Train, Wifi, Trash2, Thermometer, Eye, EyeOff } from 'lucide-react'
import { systems, System } from '../data/systems'

interface LayerSelectorProps {
  selectedSystem: System | null
  visibleSystems: Record<string, boolean>
  onSelectSystem: (system: System) => void
  onToggleVisibility: (systemId: string) => void
}

const getSystemIcon = (id: string) => {
  switch (id) {
    case 'water':
      return <Droplet className="w-4 h-4" />
    case 'power':
      return <Zap className="w-4 h-4" />
    case 'mobility':
      return <Train className="w-4 h-4" />
    case 'connectivity':
      return <Wifi className="w-4 h-4" />
    case 'waste':
      return <Trash2 className="w-4 h-4" />
    case 'climate':
      return <Thermometer className="w-4 h-4" />
    default:
      return <Droplet className="w-4 h-4" />
  }
}

export function LayerSelector({
  selectedSystem,
  visibleSystems,
  onSelectSystem,
  onToggleVisibility,
}: LayerSelectorProps) {
  return (
    <div className="w-full lg:w-[230px] bg-[#08090C] lg:border-r border-[#FAF8F1]/10 p-4 lg:p-6 flex flex-row lg:flex-col justify-start lg:justify-between select-none">
      <div className="w-full">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#85847F] mb-4 lg:mb-6">
          EXPLORE SYSTEMS
        </div>

        <div className="flex flex-row lg:flex-col overflow-x-auto space-x-2 lg:space-x-0 lg:space-y-2">
          {systems.map((system) => {
            const isSelected = selectedSystem?.id === system.id
            const isVisible = visibleSystems[system.id] ?? true

            return (
              <div
                key={system.id}
                onClick={() => onSelectSystem(system)}
                className={`group flex items-center justify-between p-2 lg:p-3 cursor-pointer transition-all border shrink-0 lg:shrink min-w-[150px] lg:min-w-0 ${
                  isSelected
                    ? 'bg-[#174BFF]/20 border-[#174BFF] text-[#FAF8F1]'
                    : 'bg-transparent border-transparent hover:bg-[#FAF8F1]/5 text-[#FAF8F1]/80 hover:text-[#FAF8F1]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span style={{ color: system.color }} className="flex items-center">
                    {getSystemIcon(system.id)}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider whitespace-nowrap">
                    {system.name}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: system.color }}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleVisibility(system.id)
                    }}
                    className="p-1 hover:text-[#FAF8F1] text-[#85847F] transition-colors"
                    aria-label={`Toggle visibility for ${system.name}`}
                  >
                    {isVisible ? (
                      <Eye className="w-3.5 h-3.5" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 opacity-40" />
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="hidden lg:block pt-6 border-t border-[#FAF8F1]/10 text-[10px] uppercase tracking-widest text-[#85847F]">
        MULTIPLE LAYERS ACTIVE
      </div>
    </div>
  )
}
