import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ArchiveItem {
  id: string
  number: string
  title: string
  subtitle: string
  copy: string
  details: string
  annotations: string[]
}

const archiveItems: ArchiveItem[] = [
  {
    id: 'surface',
    number: '001',
    title: 'THE SURFACE',
    subtitle: 'Street Level View',
    copy: 'What we see is only the beginning.',
    details: 'The top layer consists of asphalt, pedestrian pathways, urban architecture, and traffic corridors. Beneath this paper-thin veneer operates the primary arterial network of modern human activity.',
    annotations: ['Pedestrian Thoroughfares', 'Building Foundations', 'Storm Gutter Inlets', 'Asphalt Sub-base'],
  },
  {
    id: 'shallow',
    number: '002',
    title: 'THE SHALLOW NETWORKS',
    subtitle: '0.5m to 4.0m Depth',
    copy: 'The systems that quietly support everyday life.',
    details: 'Positioned immediately below street pavements are gas lines, low-voltage power networks, fiber optic trunks, and potable water delivery conduits. Easily accessible for maintenance.',
    annotations: ['Potable Water Mains', 'Fiber Optic Vaults', 'Electrical Distribution', 'Natural Gas Feeders'],
  },
  {
    id: 'transport',
    number: '003',
    title: 'THE TRANSPORT LAYER',
    subtitle: '5.0m to 25.0m Depth',
    copy: 'Movement does not stop where the streets end.',
    details: 'Mass transit underground metro corridors, subterranean train stations, pedestrian underpasses, and emergency evacuation shafts cut deep into bedrock layers.',
    annotations: ['High-Capacity Metro Tunnels', 'Station Mezzanines', 'Ventilation Shafts', 'Emergency Evacuation Passages'],
  },
  {
    id: 'deep',
    number: '004',
    title: 'THE DEEP LAYER',
    subtitle: '30.0m+ Depth',
    copy: 'Below the infrastructure lies another world entirely.',
    details: 'Deep geological strata, primary water interception tunnels, geothermal heat exchanges, subterranean aquifers, and massive storm retention reservoirs.',
    annotations: ['Geological Bedrock Strata', 'Storm Overflow Reservoirs', 'Geothermal Heat Pumps', 'Deep Aquifer Wells'],
  },
]

function ArchiveArtwork({ id }: { id: string }) {
  switch (id) {
    case 'surface':
      return (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-current" fill="none">
          <rect x="50" y="50" width="120" height="180" stroke="#08090C" strokeWidth="2" />
          <rect x="200" y="80" width="100" height="150" stroke="#08090C" strokeWidth="2" />
          <rect x="330" y="40" width="120" height="190" stroke="#08090C" strokeWidth="2" />
          <line x1="0" y1="230" x2="500" y2="230" stroke="#08090C" strokeWidth="3" />
          <line x1="0" y1="250" x2="500" y2="250" stroke="#1035B9" strokeWidth="1" strokeDasharray="6 4" />
          {/* Trees & streetlights */}
          <path d="M 180 230 L 180 200 L 175 190 L 185 190 Z" fill="#08090C" />
          <circle cx="180" cy="180" r="12" stroke="#08090C" strokeWidth="1.5" />
        </svg>
      )
    case 'shallow':
      return (
        <svg viewBox="0 0 500 300" className="w-full h-full">
          <line x1="0" y1="40" x2="500" y2="40" stroke="#08090C" strokeWidth="2" />
          {/* Parallel pipes */}
          <path d="M 0 80 C 150 80, 250 140, 500 140" fill="none" stroke="#35A9FF" strokeWidth="5" />
          <path d="M 0 110 C 150 110, 250 170, 500 170" fill="none" stroke="#F07838" strokeWidth="4" />
          <path d="M 0 160 H 500" fill="none" stroke="#789B70" strokeWidth="6" strokeDasharray="12 6" />
          <rect x="220" y="100" width="40" height="50" fill="none" stroke="#08090C" strokeWidth="2" />
        </svg>
      )
    case 'transport':
      return (
        <svg viewBox="0 0 500 300" className="w-full h-full">
          <rect x="60" y="80" width="380" height="140" rx="10" fill="none" stroke="#08090C" strokeWidth="3" />
          <line x1="60" y1="200" x2="440" y2="200" stroke="#1035B9" strokeWidth="4" />
          {/* Metro train body */}
          <rect x="120" y="110" width="180" height="70" fill="#174BFF" opacity="0.1" stroke="#174BFF" strokeWidth="2" />
          <circle cx="160" cy="145" r="8" fill="#174BFF" />
          <circle cx="210" cy="145" r="8" fill="#174BFF" />
          <circle cx="260" cy="145" r="8" fill="#174BFF" />
        </svg>
      )
    case 'deep':
      return (
        <svg viewBox="0 0 500 300" className="w-full h-full">
          <path d="M 0 50 Q 250 120, 500 50" fill="none" stroke="#80634C" strokeWidth="3" />
          <path d="M 0 120 Q 250 190, 500 120" fill="none" stroke="#1035B9" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="250" cy="220" r="40" fill="none" stroke="#174BFF" strokeWidth="3" />
          <path d="M 230 220 H 270 M 250 200 V 240" stroke="#174BFF" strokeWidth="2" />
        </svg>
      )
    default:
      return null
  }
}

export function Archive() {
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null)

  return (
    <section id="archive" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            EDITORIAL ARCHIVE / 004
          </span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] text-[var(--almost-black)] uppercase">
            Every layer <br />
            <span className="italic font-normal">has a story.</span>
          </h2>
        </div>

        {/* 4 Editorial Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {archiveItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedItem(item)}
              className="bg-[var(--paper-white)] border border-[var(--almost-black)]/15 p-8 cursor-pointer group flex flex-col justify-between h-[480px] transition-all hover:border-[var(--electric-blue)]"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)]">
                    {item.number} / {item.subtitle}
                  </span>
                  <span className="text-xs font-bold text-[var(--almost-black)] group-hover:text-[var(--electric-blue)]">
                    EXPAND ↗
                  </span>
                </div>
                <h3 className="font-serif text-3xl uppercase text-[var(--almost-black)] group-hover:text-[var(--electric-blue)] transition-colors">
                  {item.title}
                </h3>
                <p className="font-serif italic text-lg text-[var(--almost-black)] opacity-80 mt-1">
                  "{item.copy}"
                </p>
              </div>

              {/* Artwork Container */}
              <div className="my-6 h-44 border-y border-[var(--almost-black)]/10 flex items-center justify-center p-4 group-hover:bg-[var(--ivory)]/40 transition-colors">
                <ArchiveArtwork id={item.id} />
              </div>

              <div className="text-[12px] uppercase tracking-wider text-[var(--muted-grey)] flex justify-between items-center">
                <span>TECHNICAL PROFILE</span>
                <span className="group-hover:translate-x-1 transition-transform">VIEW ARCHIVE RECORD →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Expanded Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--almost-black)]/90 backdrop-blur-md p-8 md:p-16 flex items-center justify-center"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--paper-white)] text-[var(--almost-black)] max-w-4xl w-full p-8 md:p-12 relative border border-[var(--paper-white)]/20 shadow-2xl"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 font-mono text-sm uppercase tracking-wider text-[var(--almost-black)] hover:text-[var(--electric-blue)]"
              >
                [CLOSE]
              </button>

              <div className="space-y-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
                  ARCHIVE RECORD {selectedItem.number}
                </span>

                <h3 className="font-serif text-4xl md:text-5xl uppercase">
                  {selectedItem.title}
                </h3>

                <p className="font-serif italic text-xl text-[var(--electric-blue)]">
                  "{selectedItem.copy}"
                </p>

                <p className="text-[16px] leading-relaxed font-sans text-[var(--almost-black)] opacity-90">
                  {selectedItem.details}
                </p>

                <div className="pt-6 border-t border-[var(--almost-black)]/10 space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-grey)]">
                    KEY ANNOTATED STRUCTURES:
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedItem.annotations.map((ann, i) => (
                      <div key={i} className="bg-[var(--ivory)] p-3 border border-[var(--almost-black)]/10 text-xs font-bold uppercase tracking-wide">
                        {ann}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
