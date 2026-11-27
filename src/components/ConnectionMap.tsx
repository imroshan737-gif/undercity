import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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

  return (
    <section id="connections" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            SYSTEM INTERDEPENDENCY / 003
          </span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] text-[var(--almost-black)] uppercase">
            Nothing works <br />
            <span className="italic font-normal">on its own.</span>
          </h2>
          <p className="text-[17px] leading-[1.8] text-[var(--muted-grey)] font-sans pt-2">
            A city is not a collection of independent systems. It is a living network of dependencies.
          </p>
        </div>

        {/* Central Visualization Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 relative bg-[var(--paper-white)] border border-[var(--almost-black)]/10 p-8 flex items-center justify-center min-h-[550px]">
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
                  <motion.path
                    key={idx}
                    d={`M ${posA.x} ${posA.y} Q ${center.x} ${center.y}, ${posB.x} ${posB.y}`}
                    fill="none"
                    stroke={isHighlighted ? '#174BFF' : '#1035B9'}
                    strokeWidth={isHighlighted ? 3 : 1.5}
                    strokeDasharray={isHighlighted ? 'none' : '4 4'}
                    opacity={isDimmed ? 0.15 : isHighlighted ? 1 : 0.4}
                    transition={{ duration: 0.3 }}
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
                    opacity={isDimmed ? 0.1 : isHighlighted ? 0.8 : 0.2}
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
                  fontSize="11"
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
                    <motion.circle
                      r="26"
                      fill={isSelected ? '#174BFF' : '#F1EDE2'}
                      stroke={node.color}
                      strokeWidth="2.5"
                      animate={{ scale: isSelected ? 1.25 : 1 }}
                      transition={{ duration: 0.2 }}
                      opacity={isDimmed ? 0.2 : 1}
                    />
                    <text
                      textAnchor="middle"
                      dy="4"
                      fill={isSelected ? '#FAF8F1' : '#08090C'}
                      fontSize="9"
                      fontWeight="bold"
                      className="font-sans tracking-wider"
                      opacity={isDimmed ? 0.2 : 1}
                    >
                      {node.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Right Information & Details Panel */}
          <div className="lg:col-span-4 bg-[var(--paper-white)] border border-[var(--almost-black)]/10 p-8 min-h-[550px] flex flex-col justify-between">
            {activeNode || selectedNode ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[var(--almost-black)]/10 pb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
                    NODE INSPECTOR
                  </span>
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: (activeNode || selectedNode)?.color }}
                  />
                </div>

                <div>
                  <h3 className="font-serif text-3xl uppercase text-[var(--almost-black)] mb-2">
                    {(activeNode || selectedNode)?.name}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--muted-grey)]">
                    {(activeNode || selectedNode)?.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[var(--almost-black)]/10">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--almost-black)]">
                    DIRECT DEPENDENCIES:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(activeNode || selectedNode)?.dependencies.map((dep) => (
                      <span
                        key={dep}
                        className="text-[11px] px-3 py-1 bg-[var(--ivory)] border border-[var(--almost-black)]/20 text-[var(--almost-black)]"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--almost-black)]">
                    DEPENDENT SYSTEMS:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(activeNode || selectedNode)?.dependents.map((dep) => (
                      <span
                        key={dep}
                        className="text-[11px] px-3 py-1 bg-[var(--electric-blue)]/10 text-[var(--electric-blue)] font-bold border border-[var(--electric-blue)]/30"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--almost-black)]/10">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--signal-orange)] mb-1">
                    POTENTIAL IMPACT ON FAILURE:
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--almost-black)] opacity-80">
                    {(activeNode || selectedNode)?.failureConsequence}
                  </p>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-4 py-12">
                <div className="w-12 h-12 border border-dashed border-[var(--electric-blue)] rounded-full mx-auto flex items-center justify-center text-[var(--electric-blue)]">
                  ⊕
                </div>
                <h4 className="font-serif text-2xl uppercase text-[var(--almost-black)]">
                  Hover or Select a Node
                </h4>
                <p className="text-[14px] text-[var(--muted-grey)] max-w-xs mx-auto">
                  Interact with the network diagram to reveal critical infrastructure dependencies and cascading failure risks.
                </p>
              </div>
            )}

            <div className="pt-6 border-t border-[var(--almost-black)]/10 text-[11px] uppercase tracking-widest text-[var(--muted-grey)] flex justify-between">
              <span>INTERACTIVE MAP</span>
              <span>NOVA CITY GRID</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
