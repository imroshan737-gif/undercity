import React, { useState, useEffect, useRef } from 'react'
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

function ArchiveCard({ item, isSelected, onSelect }: { item: ArchiveItem; isSelected: boolean; onSelect: () => void }) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect()
    }
  }

  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      className={`bg-[var(--ivory)] border cursor-pointer flex flex-col justify-between transition-all overflow-hidden ${
        isSelected ? 'border-[var(--electric-blue)]' : 'border-[var(--almost-black)]/15 hover:border-[var(--electric-blue)]'
      }`}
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
  )
}

function ExpandedPanel({ item, onClose }: { item: ArchiveItem; onClose: () => void }) {
  const backdropRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => {
    contentRef.current?.focus()
  }, [])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) {
      onClose()
    }
  }

  return (
    <motion.div
      ref={backdropRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] bg-[rgba(8,9,12,0.55)] backdrop-blur-[8px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expanded-title"
    >
      <motion.div
        ref={contentRef}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
        className="relative w-full max-w-[1100px] h-[min(640px,86vh)] bg-[#F1EDE2] border border-[var(--electric-blue)]/40 flex overflow-hidden md:p-0"
        tabIndex={-1}
      >
        <button
          onClick={onClose}
          className="absolute top-[24px] right-[24px] w-[24px] h-[24px] flex items-center justify-center text-[var(--almost-black)] hover:text-[var(--electric-blue)] transition-colors text-[24px] leading-none z-10"
          aria-label="Close expanded view"
        >
          ×
        </button>

        {/* Desktop: two-column layout */}
        <div className="hidden lg:flex lg:w-1/2 h-full relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mobile: image on top */}
        <div className="lg:hidden w-full h-[40%] flex-shrink-0 relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text panel - single column stack */}
        <div className="lg:w-1/2 lg:h-full lg:flex lg:items-center lg:justify-center w-full flex-1 p-[24px] lg:p-[48px] overflow-y-auto">
          <div className="w-full max-w-[560px] space-y-6">
            {/* Eyebrow */}
            <span className="block text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] font-sans">
              {item.number} / {item.subtitle}
            </span>

            {/* Title */}
            <h3 id="expanded-title" className="font-serif text-[56px] leading-[1] text-[var(--almost-black)] uppercase">
              {item.title}
            </h3>

            {/* Quote */}
            <p className="font-serif italic text-[22px] leading-[1.4] text-[var(--almost-black)] border-l-2 border-[var(--electric-blue)] pl-4">
              "{item.copy}"
            </p>

            {/* Description */}
            <p className="text-[17px] leading-[1.7] text-[var(--almost-black)] max-w-[52ch] font-sans">
              {item.details}
            </p>

            {/* Annotations */}
            <div className="space-y-2 pt-4 border-t border-[var(--almost-black)]/10">
              <span className="block text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)] font-sans">
                ANNOTATIONS
              </span>
              <div className="flex flex-wrap gap-[8px]">
                {item.annotations.map((ann, idx) => (
                  <span
                    key={idx}
                    className="text-[13px] px-3 py-1 border border-[var(--almost-black)]/20 text-[var(--almost-black)] font-medium font-sans"
                  >
                    {ann}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Archive() {
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null)

  const handleCardClick = (item: ArchiveItem) => {
    setSelectedItem((prev) => (prev?.id === item.id ? null : item))
  }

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {archiveItems.map((item) => (
            <ArchiveCard
              key={item.id}
              item={item}
              isSelected={selectedItem?.id === item.id}
              onSelect={() => handleCardClick(item)}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {selectedItem && (
            <ExpandedPanel item={selectedItem} onClose={() => setSelectedItem(null)} />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
