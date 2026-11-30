import React from 'react'
import { System } from '../data/systems'

interface SystemDetailsProps {
  system: System | null
}

export function SystemDetails({ system }: SystemDetailsProps) {
  if (!system) {
    return (
      <div className="w-full md:w-[250px] bg-[#08090C] border-l border-[#FAF8F1]/10 p-6 text-[#FAF8F1] flex items-center justify-center">
        <p className="text-xs uppercase tracking-wider text-[#85847F]">Select a system</p>
      </div>
    )
  }

  // Generate illustrative components based on system id per SPEC 7.2
  const getComponents = (id: string) => {
    switch (id) {
      case 'water':
        return ['Main pipelines', 'Distribution lines', 'Storage reservoirs', 'Treatment facilities']
      case 'power':
        return ['Substations', 'Transmission networks', 'Distribution lines', 'Transformer nodes']
      case 'mobility':
        return ['Metro tunnels', 'Platform interchanges', 'Ventilation shafts', 'Signaling loops']
      case 'connectivity':
        return ['Fiber-optic trunks', 'Signal nodes', 'Communication hubs', 'Underground conduits']
      case 'waste':
        return ['Storm drains', 'Wastewater interceptors', 'Effluent channels', 'Retention basins']
      case 'climate':
        return ['Geothermal loops', 'Thermal sensors', 'Soil insulation barriers', 'Aquifer heat sinks']
      default:
        return ['Main conduits', 'Junction nodes', 'Access vaults', 'Monitoring stations']
    }
  }

  return (
    <div className="w-full lg:w-[250px] bg-[#08090C] lg:border-l border-[#FAF8F1]/10 p-6 text-[#FAF8F1] flex flex-col justify-between">
      <div className="space-y-6">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#85847F] mb-2">
            SYSTEM DETAILS
          </div>
          <h3 className="font-serif text-2xl uppercase tracking-wide" style={{ color: system.color }}>
            {system.name}
          </h3>
          <p className="text-xs italic text-[#FAF8F1]/80 mt-1 font-serif">
            "{system.headline}"
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#85847F]">
            NETWORK COMPONENTS (ILLUSTRATIVE)
          </div>
          <ul className="space-y-1.5">
            {getComponents(system.id).map((comp, idx) => (
              <li key={idx} className="text-xs text-[#FAF8F1]/90 flex items-center space-x-2">
                <span className="w-1 h-1 rounded-full bg-[#174BFF]" />
                <span>{comp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1 pt-4 border-t border-[#FAF8F1]/10">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#85847F]">
            NETWORK STATUS
          </div>
          <div className="text-xs font-mono font-bold tracking-wider text-[#FAF8F1]">
            DEMO MODEL
          </div>
        </div>

        <div className="space-y-1 pt-2">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#85847F]">
            CONNECTIONS
          </div>
          <div className="text-xs text-[#FAF8F1]/90">
            3 connected systems
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[#FAF8F1]/10 text-[9px] uppercase tracking-widest text-[#85847F]">
        ILLUSTRATIVE DATA ONLY
      </div>
    </div>
  )
}
