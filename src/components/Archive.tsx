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
    copy: 'Streets are for walking; cars and freight move below.',
    details: 'In 2100, the streets belong to pedestrians, with most logistics and transport pushed to the layers below.',
    annotations: ['Pedestrian Thoroughfares', 'Building Foundations', 'Storm Gutter Inlets', 'Asphalt Sub-base'],
    image: '/archive-surface.webp',
  },
  {
    id: 'shallow',
    number: '002',
    title: 'THE SHALLOW NETWORKS',
    subtitle: '0.5m to 4.0m Depth',
    copy: 'Water pipes and fiber cables run side by side under every block.',
    details: 'This layer manages instant data and water supply, fully automated and integrated into every building structure.',
    annotations: ['Potable Water Mains', 'Fiber Optic Vaults', 'Electrical Distribution', 'Natural Gas Feeders'],
    image: '/archive-networks.webp',
  },
  {
    id: 'transport',
    number: '003',
    title: 'THE TRANSPORT LAYER',
    subtitle: '5.0m to 25.0m Depth',
    copy: 'Metro and freight tunnels move the city without a single surface road.',
    details: 'A seamless web of hyper-speed logistics and transit corridors that keep the city humming without a sound.',
    annotations: ['High-Capacity Metro Tunnels', 'Station Mezzanines', 'Ventilation Shafts', 'Emergency Evacuation Passages'],
    image: '/archive-transport.webp',
  },
  {
    id: 'deep',
    number: '004',
    title: 'THE DEEP LAYER',
    subtitle: '30.0m+ Depth',
    copy: 'Geothermal loops and data vaults anchor the whole system.',
    details: 'Deep geothermal exchanges and massive data reservoirs that regulate the climate and energy balance for the city.',
    annotations: ['Geological Bedrock Strata', 'Storm Overflow Reservoirs', 'Geothermal Heat Pumps', 'Deep Aquifer Wells'],
    image: '/archive-deep.webp',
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedItem(item)}
              className="bg-[var(--ivory)] border border-[var(--almost-black)]/15 cursor-pointer flex flex-col justify-between transition-all hover:border-[var(--electric-blue)] overflow-hidden"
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
    </section>
  )
}
