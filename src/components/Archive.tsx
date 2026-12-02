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
  image: string
}

const archiveItems: ArchiveItem[] = [
  {
    id: 'surface',
    number: '001',
    title: 'THE SURFACE',
    subtitle: 'Street Level View',
    copy: 'A surface for people, not cars.',
    details: 'In 2100, the streets belong to pedestrians, with most logistics and transport pushed to the layers below.',
    annotations: ['Pedestrian Thoroughfares', 'Building Foundations', 'Storm Gutter Inlets', 'Asphalt Sub-base'],
    image: '/src/assets/images/desktop/archive-surface.webp',
  },
  {
    id: 'shallow',
    number: '002',
    title: 'THE SHALLOW NETWORKS',
    subtitle: '0.5m to 4.0m Depth',
    copy: 'The heartbeat of the 2100 grid.',
    details: 'This layer manages instant data and water supply, fully automated and integrated into every building structure.',
    annotations: ['Potable Water Mains', 'Fiber Optic Vaults', 'Electrical Distribution', 'Natural Gas Feeders'],
    image: '/src/assets/images/desktop/archive-networks.webp',
  },
  {
    id: 'transport',
    number: '003',
    title: 'THE TRANSPORT LAYER',
    subtitle: '5.0m to 25.0m Depth',
    copy: 'Movement, automated and instant.',
    details: 'A seamless web of hyper-speed logistics and transit corridors that keep the city humming without a sound.',
    annotations: ['High-Capacity Metro Tunnels', 'Station Mezzanines', 'Ventilation Shafts', 'Emergency Evacuation Passages'],
    image: '/src/assets/images/desktop/archive-transport.webp',
  },
  {
    id: 'deep',
    number: '004',
    title: 'THE DEEP LAYER',
    subtitle: '30.0m+ Depth',
    copy: 'The foundation of the future.',
    details: 'Deep geothermal exchanges and massive data reservoirs that regulate the climate and energy balance for the city.',
    annotations: ['Geological Bedrock Strata', 'Storm Overflow Reservoirs', 'Geothermal Heat Pumps', 'Deep Aquifer Wells'],
    image: '/src/assets/images/desktop/archive-deep.webp',
  },
]

export function Archive() {
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null)

  return (
    <section id="archive" className="py-24 md:py-16 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-12 space-y-4">
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
            EDITORIAL ARCHIVE / 004
          </span>
          <h2 className="font-serif text-[clamp(56px,7vw,104px)] leading-[0.95] text-[var(--almost-black)] uppercase">
            Every layer <br />
            <span className="italic font-normal">has a story.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {archiveItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedItem(item)}
              className="bg-[var(--ivory)] border border-[var(--almost-black)]/15 cursor-pointer group flex flex-col justify-between h-[500px] transition-all hover:border-[var(--electric-blue)] overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)]">
                    {item.number} / {item.subtitle}
                  </span>
                  <span className="text-xs font-bold text-[var(--almost-black)] group-hover:text-[var(--electric-blue)]">
                    EXPAND ↗
                  </span>
                </div>
                <h3 className="font-serif text-3xl uppercase text-[var(--almost-black)] group-hover:text-[var(--electric-blue)] transition-colors">
                  {item.title}
                </h3>
                <p className="font-serif italic text-base text-[var(--almost-black)] opacity-80 mt-1">
                  "{item.copy}"
                </p>
              </div>

              <div className="flex-1 w-full overflow-hidden relative bg-[var(--ivory)]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={600}
                  height={350}
                  className="w-full h-full object-cover mix-blend-multiply opacity-95 transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 border-t border-[var(--almost-black)]/10 text-[12px] uppercase tracking-wider text-[var(--almost-black)] font-medium flex justify-between items-center">
                <span>TECHNICAL PROFILE</span>
                <span className="group-hover:translate-x-1 transition-transform">VIEW RECORD →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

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
                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)]">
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
                  <div className="text-[12px] font-bold uppercase tracking-wider text-[var(--muted-grey)]">
                    KEY ANNOTATED STRUCTURES:
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedItem.annotations.map((ann, i) => (
                      <div key={i} className="bg-[var(--ivory)] p-3 border border-[var(--almost-black)]/10 text-xs font-bold uppercase tracking-wide text-[var(--almost-black)]">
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
