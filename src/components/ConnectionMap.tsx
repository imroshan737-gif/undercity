import { useState } from 'react'
import { networkNodes, networkLinks, NetworkNode } from '../data/network'

export function ConnectionMap() {
  const [activeNode, setActiveNode] = useState<NetworkNode | null>(null)
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null)

  // Layout calculations for 6 nodes in a circle around center (300, 300)
  const center = { x: 300, y: 300 }
  const radius = 190

  const nodePositions = networkNodes.reduce((acc, node, index) => {
    const angle = (index * 60 - 90) * (Math.PI / 180)
    acc[node.id] = {
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle),
    }
    return acc
  }, {} as Record<string, { x: number; y: number }>)

  const isConnected = (id1: string, id2: string) => {
    return networkLinks.some(
      (l) => (l.from === id1 && l.to === id2) || (l.from === id2 && l.to === id1)
    )
  }

  const current = activeNode || selectedNode

  return (
    <section id="connections" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10 max-md:py-12">
      <div className="container mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4 max-md:mb-10">
          <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            SYSTEM INTERDEPENDENCY / 003
          </span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] text-[#08090C] uppercase">
            Nothing works <br />
            <span className="italic font-normal">on its own.</span>
          </h2>
          <p className="text-[19px] leading-[1.8] text-[#08090C] font-sans pt-2">
            A city is a set of systems that depend on each other. Here is how those links connect.
          </p>
        </div>

        {/* Central Visualization Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-md:items-start max-md:gap-6">
          <div className="lg:col-span-8 relative bg-[var(--paper-white)] border border-[#08090C]/10 p-8 flex items-center justify-center h-[600px] max-md:min-h-0 max-md:w-full max-md:h-auto max-md:aspect-[4/3] max-md:max-h-[360px]">
            <svg viewBox="0 0 600 600" className="w-full max-w-[550px] h-auto overflow-visible">
              {/* Connection Curves */}
              {networkLinks.map((link, idx) => {
                const posA = nodePositions[link.from]
                const posB = nodePositions[link.to]
                const isHighlighted =
                  activeNode &&
                  (activeNode.id === link.from || activeNode.id === link.to)

                const isDimmed = activeNode && !isHighlighted

                return (
                  <path
                    key={idx}
                    d={`M ${posA.x} ${posA.y} Q ${center.x} ${center.y}, ${posB.x} ${posB.y}`}
                    fill="none"
                    stroke={isHighlighted ? '#174BFF' : '#1035B9'}
                    strokeWidth={isHighlighted ? 3 : 1.5}
                    strokeDasharray={isHighlighted ? 'none' : '4 4'}
                    opacity={isDimmed ? 0.15 : isHighlighted ? 1 : 0.6}
                    style={{ transition: 'stroke 0.3s, stroke-width 0.3s, opacity 0.3s' }}
                  />
                )
              })}

              {/* Lines connecting nodes to central city node */}
              {networkNodes.map((node) => {
                const pos = nodePositions[node.id]
                const isHighlighted =
                  activeNode &&
                  (activeNode.id === node.id || isConnected(activeNode.id, node.id))
                const isDimmed = activeNode && !isHighlighted

                return (
                  <line
                    key={`center-${node.id}`}
                    x1={center.x}
                    y1={center.y}
                    x2={pos.x}
                    y2={pos.y}
                    stroke="#08090C"
                    strokeWidth="1"
                    opacity={isDimmed ? 0.1 : isHighlighted ? 0.8 : 0.35}
                  />
                )
              })}

              {/* Central Node: THE CITY */}
              <g transform={`translate(${center.x}, ${center.y})`}>
                <circle r="38" fill="#08090C" />
                <circle r="44" fill="none" stroke="#174BFF" strokeWidth="1.5" strokeDasharray="3 3" />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FAF8F1"
                  fontSize="13"
                  fontWeight="bold"
                  className="font-sans uppercase tracking-widest"
                >
                  THE CITY
                </text>
              </g>

              {/* Outer Nodes */}
              {networkNodes.map((node) => {
                const pos = nodePositions[node.id]
                const isSelected = activeNode?.id === node.id
                const isRelated = activeNode && isConnected(activeNode.id, node.id)
                const isDimmed = activeNode && !isSelected && !isRelated

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveNode(node)}
                    onMouseLeave={() => setActiveNode(null)}
                    onClick={() => setSelectedNode(node)}
                  >
                    {/* Fixed invisible hit area, larger than the node, so hover never flickers */}
                    <circle r="34" fill="transparent" />

                    {/* Visible node: no scale on hover, colour change only */}
                    <circle
                      r="26"
                      fill={isSelected ? '#174BFF' : '#F1EDE2'}
                      stroke={node.color}
                      strokeWidth={isSelected ? 3.5 : 2.5}
                      opacity={isDimmed ? 0.2 : 1}
                      pointerEvents="none"
                    />
                    <text
                      textAnchor="middle"
                      dy="4"
                      fill={isSelected ? '#FAF8F1' : '#08090C'}
                      fontSize="11"
                      fontWeight="bold"
                      className="font-sans tracking-wider"
                      opacity={isDimmed ? 0.2 : 1}
                      pointerEvents="none"
                    >
                      {node.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Right Information & Details Panel */}
          <div className="lg:col-span-4 bg-[var(--paper-white)] border border-[#08090C]/10 p-8 h-[600px] overflow-hidden flex flex-col">
            {current ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#08090C]/10 pb-4">
                  <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
                    NODE INSPECTOR
                  </span>
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: current.color }}
                  />
                </div>

                <div>
                  <h3 className="font-serif text-3xl uppercase text-[#08090C] mb-2">
                    {current.name}
                  </h3>
                  <p className="text-[17px] leading-relaxed text-[#08090C]">
                    {current.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#08090C]/10">
                  <div className="text-[13px] font-bold uppercase tracking-wider text-[#08090C]">
                    DIRECT DEPENDENCIES:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {current.dependencies.map((dep) => (
                      <span
                        key={dep}
                        className="text-[13px] px-3 py-1 bg-[var(--ivory)] border border-[#08090C]/20 text-[#08090C] font-medium"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-[13px] font-bold uppercase tracking-wider text-[#08090C]">
                    DEPENDENT SYSTEMS:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {current.dependents.map((dep) => (
                      <span
                        key={dep}
                        className="text-[13px] px-3 py-1 bg-[var(--electric-blue)]/10 text-[var(--electric-blue)] font-bold border border-[var(--electric-blue)]/30"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#08090C]/10">
                  <div className="text-[13px] font-bold uppercase tracking-wider text-[var(--signal-orange)] mb-1">
                    POTENTIAL IMPACT ON FAILURE:
                  </div>
                  <p className="text-[16px] leading-relaxed text-[#08090C]">
                    {current.failureConsequence}
                  </p>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-4 py-12">
                <div className="w-12 h-12 border border-dashed border-[var(--electric-blue)] rounded-full mx-auto flex items-center justify-center text-[var(--electric-blue)]">
                  ⊕
                </div>
                <h4 className="font-serif text-2xl uppercase text-[#08090C]">
                  Hover or Select a Node
                </h4>
                <p className="text-[17px] text-[#08090C] max-w-xs mx-auto">
                  Interact with the network diagram to reveal critical infrastructure dependencies and cascading failure risks.
                </p>
              </div>
            )}

            <div className="pt-6 border-t border-[#08090C]/10 text-[13px] uppercase tracking-widest text-[#08090C] font-semibold flex justify-between">
              <span>INTERACTIVE MAP</span>
              <span>NOVA CITY GRID</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}