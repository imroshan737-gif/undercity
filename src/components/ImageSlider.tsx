import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Pause, Maximize2, X } from 'lucide-react'
import {
  galleryPlates,
  galleryCategories,
  type GalleryCategory,
  type GalleryPlate,
} from '../data/gallery'

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.985,
  }),
}

export function ImageSlider() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const sectionRef = useRef<HTMLElement | null>(null)

  const filteredPlates = useMemo<GalleryPlate[]>(() => {
    if (activeCategory === 'all') return galleryPlates
    return galleryPlates.filter((plate) => plate.category === activeCategory)
  }, [activeCategory])

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      all: galleryPlates.length,
      systems: 0,
      planner: 0,
      timeline: 0,
      archive: 0,
      exhibition: 0,
    }
    for (const plate of galleryPlates) {
      counts[plate.category] += 1
    }
    return counts
  }, [])

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredPlates.length - 1))
  const activePlate = filteredPlates[safeIndex] ?? galleryPlates[0]

  const goTo = useCallback(
    (nextIndex: number) => {
      if (filteredPlates.length === 0) return
      const normalized =
        ((nextIndex % filteredPlates.length) + filteredPlates.length) % filteredPlates.length
      setDirection(nextIndex >= safeIndex ? 1 : -1)
      setCurrentIndex(normalized)
    },
    [filteredPlates.length, safeIndex]
  )

  const handleNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % filteredPlates.length)
  }, [filteredPlates.length])

  const handlePrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + filteredPlates.length) % filteredPlates.length)
  }, [filteredPlates.length])

  const handleCategoryChange = (cat: GalleryCategory) => {
    setDirection(1)
    setActiveCategory(cat)
    setCurrentIndex(0)
  }

  // Preload adjacent images for instantaneous, flicker-free sliding
  useEffect(() => {
    if (filteredPlates.length <= 1) return
    const nextIdx = (safeIndex + 1) % filteredPlates.length
    const prevIdx = (safeIndex - 1 + filteredPlates.length) % filteredPlates.length
    ;[filteredPlates[nextIdx]?.src, filteredPlates[prevIdx]?.src].forEach((src) => {
      if (!src) return
      const img = new Image()
      img.src = src
    })
  }, [safeIndex, filteredPlates])

  // Auto-scroll active thumbnail into horizontal view without moving page scroll
  useEffect(() => {
    const btn = thumbRefs.current[safeIndex]
    if (btn && btn.parentElement) {
      const container = btn.parentElement
      const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2
      container.scrollTo({ left: targetLeft, behavior: 'smooth' })
    }
  }, [safeIndex, activeCategory])

  // Optional autoplay
  useEffect(() => {
    if (!isAutoPlaying || lightboxOpen) return
    const id = window.setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % filteredPlates.length)
    }, 3600)
    return () => window.clearInterval(id)
  }, [isAutoPlaying, lightboxOpen, filteredPlates.length])

  // Keyboard navigation when lightbox is open or section is focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false)
        if (e.key === 'ArrowRight') handleNext()
        if (e.key === 'ArrowLeft') handlePrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, handleNext, handlePrev])

  const handleSectionKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    }
  }

  const formattedIndex = String(safeIndex + 1).padStart(2, '0')
  const formattedTotal = String(filteredPlates.length).padStart(2, '0')

  return (
    <section
      id="gallery"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={handleSectionKeyDown}
      aria-label="Complete Image Plate Slider"
      className="py-24 md:py-28 bg-[var(--ivory)] dark:bg-[#0B0D12] px-8 md:px-24 border-b border-[var(--almost-black)]/10 dark:border-[#FAF8F1]/10 focus:outline-none"
    >
      <div className="container mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] dark:text-[var(--water-blue)]">
              VISUAL INDEX / ALL {galleryPlates.length} PLATES
            </span>
            <h2 className="font-serif text-[clamp(48px,6.5vw,92px)] leading-[0.95] text-[var(--almost-black)] dark:text-[#FAF8F1] uppercase">
              Every plate. <br />
              <span className="italic font-normal">One continuous cut.</span>
            </h2>
            <p className="text-[17px] md:text-[18px] leading-[1.7] text-[var(--almost-black)]/80 dark:text-[#FAF8F1]/75 max-w-2xl font-sans">
              Slide across every architectural plate in the exhibition—from surface streets and six core networks to all twenty-seven 2100 city configurations.
            </p>
          </div>

          {/* Slide Counter & Quick Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="px-4 py-2.5 border border-[var(--almost-black)]/15 dark:border-[#FAF8F1]/20 bg-[var(--paper-white)] dark:bg-[#12161F] text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--almost-black)] dark:text-[#FAF8F1] tabular-nums">
              PLATE {formattedIndex} / {formattedTotal}
            </div>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((v) => !v)}
              aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--almost-black)]/15 dark:border-[#FAF8F1]/20 bg-[var(--paper-white)] dark:bg-[#12161F] text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--almost-black)] dark:text-[#FAF8F1] hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] dark:hover:border-[var(--water-blue)] dark:hover:text-[var(--water-blue)] transition-colors rounded-none"
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoPlaying ? 'PAUSE' : 'AUTO'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 pb-2 border-b border-[var(--almost-black)]/10 dark:border-[#FAF8F1]/10"
          role="tablist"
          aria-label="Filter image plates by category"
        >
          {galleryCategories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 border rounded-none ${
                  isActive
                    ? 'bg-[var(--electric-blue)] border-[var(--electric-blue)] text-[#FAF8F1]'
                    : 'bg-transparent border-[var(--almost-black)]/15 dark:border-[#FAF8F1]/15 text-[var(--almost-black)]/75 dark:text-[#FAF8F1]/70 hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] dark:hover:border-[var(--water-blue)] dark:hover:text-[var(--water-blue)]'
                }`}
              >
                {cat.label} ({categoryCounts[cat.id]})
              </button>
            )
          })}
        </div>

        {/* Main Slider Stage */}
        <div className="border border-[var(--almost-black)]/15 dark:border-[#FAF8F1]/15 bg-[var(--paper-white)] dark:bg-[#11141B] overflow-hidden">
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] bg-[#08090C] overflow-hidden select-none">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activePlate.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.28, ease: 'easeOut' },
                  scale: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55 || info.velocity.x < -300) {
                    handleNext()
                  } else if (info.offset.x > 55 || info.velocity.x > 300) {
                    handlePrev()
                  }
                }}
                className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
              >
                <img
                  src={activePlate.src}
                  alt={activePlate.title}
                  draggable={false}
                  className="w-full h-full object-contain bg-[#08090C]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Top Plate Tag */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <span className="inline-block px-3 py-1.5 bg-[#08090C]/80 backdrop-blur-md border border-[#FAF8F1]/20 text-[#FAF8F1] text-[10px] font-bold uppercase tracking-[0.2em]">
                {activePlate.tag}
              </span>
            </div>

            {/* Expand to Lightbox Button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Inspect plate in fullscreen"
              className="absolute top-4 right-4 z-10 p-2.5 bg-[#08090C]/80 backdrop-blur-md border border-[#FAF8F1]/20 text-[#FAF8F1] hover:bg-[var(--electric-blue)] hover:border-[var(--electric-blue)] transition-colors rounded-none"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Prev / Next Overlay Controls */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous plate"
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#08090C]/75 backdrop-blur-md border border-[#FAF8F1]/25 text-[#FAF8F1] hover:bg-[var(--electric-blue)] hover:border-[var(--electric-blue)] transition-all duration-200 rounded-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next plate"
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#08090C]/75 backdrop-blur-md border border-[#FAF8F1]/25 text-[#FAF8F1] hover:bg-[var(--electric-blue)] hover:border-[var(--electric-blue)] transition-all duration-200 rounded-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption & Continuous Range Slider Scrubber */}
          <div className="p-6 md:p-8 border-t border-[var(--almost-black)]/10 dark:border-[#FAF8F1]/10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric-blue)] dark:text-[var(--water-blue)]">
                  {activePlate.subtitle}
                </div>
                <h3 className="font-serif text-2xl md:text-4xl text-[var(--almost-black)] dark:text-[#FAF8F1] uppercase">
                  {activePlate.title}
                </h3>
              </div>
              <p className="text-[15px] md:text-[16px] leading-relaxed text-[var(--almost-black)]/80 dark:text-[#FAF8F1]/75 max-w-xl font-sans">
                {activePlate.description}
              </p>
            </div>

            {/* Interactive Range Slider */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted-grey)] dark:text-[#A1A09A] shrink-0">
                SLIDE
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(0, filteredPlates.length - 1)}
                value={safeIndex}
                onChange={(e) => goTo(Number(e.target.value))}
                aria-label="Slide through available plates"
                className="undercity-range-slider w-full cursor-pointer"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--almost-black)] dark:text-[#FAF8F1] tabular-nums shrink-0">
                {formattedIndex}/{formattedTotal}
              </span>
            </div>

            {/* Thumbnail Filmstrip */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 undercity-filmstrip">
              {filteredPlates.map((plate, idx) => {
                const isSelected = idx === safeIndex
                return (
                  <button
                    key={plate.id}
                    ref={(el) => {
                      thumbRefs.current[idx] = el
                    }}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View ${plate.title}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`relative shrink-0 w-24 h-14 overflow-hidden border transition-all duration-200 rounded-none ${
                      isSelected
                        ? 'border-[var(--electric-blue)] dark:border-[var(--water-blue)] ring-1 ring-[var(--electric-blue)] dark:ring-[var(--water-blue)] opacity-100 scale-[1.03]'
                        : 'border-[var(--almost-black)]/15 dark:border-[#FAF8F1]/15 opacity-60 hover:opacity-95'
                    }`}
                  >
                    <img
                      src={plate.src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0.5 right-1 text-[9px] font-bold px-1 bg-[#08090C]/75 text-[#FAF8F1] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] bg-[#08090C]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
          >
            <div
              className="flex items-center justify-between text-[#FAF8F1]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-0.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--water-blue)]">
                  {activePlate.tag} · {formattedIndex}/{formattedTotal}
                </div>
                <div className="font-serif text-xl md:text-2xl uppercase">{activePlate.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen plate view"
                className="p-2.5 border border-[#FAF8F1]/25 hover:border-[var(--water-blue)] hover:text-[var(--water-blue)] transition-colors rounded-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePlate.src}
                alt={activePlate.title}
                className="max-w-full max-h-[75vh] object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous plate"
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 bg-[#08090C]/80 border border-[#FAF8F1]/25 text-[#FAF8F1] hover:bg-[var(--electric-blue)] transition-colors rounded-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next plate"
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 bg-[#08090C]/80 border border-[#FAF8F1]/25 text-[#FAF8F1] hover:bg-[var(--electric-blue)] transition-colors rounded-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p
              className="text-center text-sm md:text-base text-[#FAF8F1]/80 max-w-2xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {activePlate.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
