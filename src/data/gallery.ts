import {
  populationOptions,
  goalOptions,
  priorityOptions,
  getWeakPoint,
  type Population,
  type Goal,
  type Priority,
} from './planner'

export type GalleryCategory = 'all' | 'systems' | 'planner' | 'timeline' | 'archive' | 'exhibition'

export interface GalleryPlate {
  id: string
  src: string
  title: string
  subtitle: string
  description: string
  category: Exclude<GalleryCategory, 'all'>
  tag: string
}

const popSlug: Record<Population, string> = {
  '2M': '2m',
  '8M': '8m',
  '20M': '20m',
}

const goalSlug: Record<Goal, string> = {
  'carbon-neutral': 'carbon',
  'water-secure': 'water',
  'heat-resilient': 'heat',
}

const prioritySlug: Record<Priority, string> = {
  'fast-transit': 'transit',
  'green-space': 'green',
  'cheap-energy': 'energy',
}

const plannerPlates: GalleryPlate[] = populationOptions.flatMap((pop) =>
  goalOptions.flatMap((goal) =>
    priorityOptions.map((priority) => {
      const slug = `${popSlug[pop.value]}-${goalSlug[goal.value]}-${prioritySlug[priority.value]}`
      return {
        id: `planner-${slug}`,
        src: `/planner-${slug}.webp`,
        title: `${pop.label} · ${goal.label}`,
        subtitle: `Priority: ${priority.label}`,
        description: getWeakPoint(pop.value, goal.value, priority.value),
        category: 'planner' as const,
        tag: `PLANNER / ${pop.label}`,
      }
    })
  )
)

export const galleryPlates: GalleryPlate[] = [
  {
    id: 'hero-city',
    src: '/hero-city.webp',
    title: 'The City Beneath the Street',
    subtitle: 'Primary Exhibition Panorama',
    description: 'Every street sits on top of a network most people never see: pipes, cables, tunnels and drains.',
    category: 'exhibition',
    tag: 'EXHIBITION / HERO',
  },
  {
    id: 'card-water',
    src: '/card-water.webp',
    title: 'Water Network',
    subtitle: '01 / Autonomous Reservoirs',
    description: 'Clean water moves through pipes under pressure, 24 hours a day.',
    category: 'systems',
    tag: 'SYSTEM / 01',
  },
  {
    id: 'card-power',
    src: '/card-power.webp',
    title: 'Electricity Grid',
    subtitle: '02 / Real-Time Load Balancing',
    description: 'Renewable grids balance supply and demand in real time for 2100 needs.',
    category: 'systems',
    tag: 'SYSTEM / 02',
  },
  {
    id: 'card-transport',
    src: '/card-transport.webp',
    title: 'Transport Network',
    subtitle: '03 / Subterranean Mobility',
    description: 'Subterranean metro and freight tunnels move people and goods without cars.',
    category: 'systems',
    tag: 'SYSTEM / 03',
  },
  {
    id: 'card-digital',
    src: '/card-digital.webp',
    title: 'Digital Network',
    subtitle: '04 / Fiber Optic Backbone',
    description: 'Fiber optics carry the signals that automate every other system.',
    category: 'systems',
    tag: 'SYSTEM / 04',
  },
  {
    id: 'card-waste',
    src: '/card-waste.webp',
    title: 'Waste System',
    subtitle: '05 / Pneumatic Resource Channels',
    description: 'Pneumatic tubes and treatment channels turn waste into reusable resources.',
    category: 'systems',
    tag: 'SYSTEM / 05',
  },
  {
    id: 'card-climate',
    src: '/card-climate.webp',
    title: 'Urban Climate',
    subtitle: '06 / Geothermal Regulation',
    description: 'Deep geothermal loops pull heat out of the ground and cool the city.',
    category: 'systems',
    tag: 'SYSTEM / 06',
  },
  {
    id: 'timeline-0600',
    src: '/timeline-0600.webp',
    title: '06:00 — The City Wakes',
    subtitle: 'Transport 45% · Energy 30% · Network 20%',
    description: 'Infrastructure systems ramp up to meet early morning demand as the city transitions from rest to activity.',
    category: 'timeline',
    tag: 'TIMELINE / 06:00',
  },
  {
    id: 'timeline-1200',
    src: '/timeline-1200.webp',
    title: '12:00 — Peak Activity',
    subtitle: 'Transport 80% · Energy 95% · Network 85%',
    description: 'High consumption across all utility grids. Infrastructure systems operate at sustained high efficiency levels.',
    category: 'timeline',
    tag: 'TIMELINE / 12:00',
  },
  {
    id: 'timeline-1800',
    src: '/timeline-1800.webp',
    title: '18:00 — Rush Hour',
    subtitle: 'Transport 100% · Energy 85% · Network 90%',
    description: 'Movement intensifies. Transport networks face maximum demand and power consumption shifts significantly.',
    category: 'timeline',
    tag: 'TIMELINE / 18:00',
  },
  {
    id: 'timeline-0000',
    src: '/timeline-0000.webp',
    title: '00:00 — After Dark',
    subtitle: 'Transport 10% · Energy 40% · Network 50%',
    description: 'Demand drops to a baseline. Underground maintenance and automated background processes take over.',
    category: 'timeline',
    tag: 'TIMELINE / 00:00',
  },
  {
    id: 'archive-surface',
    src: '/archive-surface.webp',
    title: '001 — The Surface',
    subtitle: 'Street Level View',
    description: 'In 2100, the streets belong to pedestrians, with most logistics and transport pushed to the layers below.',
    category: 'archive',
    tag: 'ARCHIVE / 001',
  },
  {
    id: 'archive-networks',
    src: '/archive-networks.webp',
    title: '002 — The Shallow Networks',
    subtitle: '0.5m to 4.0m Depth',
    description: 'Water pipes and fiber cables run side by side under every block, automated and integrated into buildings.',
    category: 'archive',
    tag: 'ARCHIVE / 002',
  },
  {
    id: 'archive-transport',
    src: '/archive-transport.webp',
    title: '003 — The Transport Layer',
    subtitle: '5.0m to 25.0m Depth',
    description: 'A seamless web of hyper-speed logistics and transit corridors that keep the city humming without a sound.',
    category: 'archive',
    tag: 'ARCHIVE / 003',
  },
  {
    id: 'archive-deep',
    src: '/archive-deep.webp',
    title: '004 — The Deep Layer',
    subtitle: '30.0m+ Depth',
    description: 'Deep geothermal exchanges and massive data reservoirs that regulate the climate and energy balance.',
    category: 'archive',
    tag: 'ARCHIVE / 004',
  },
  ...plannerPlates,
  {
    id: 'closing-plate',
    src: '/closing-plate.webp',
    title: 'Engraved 2100 City Cross-Section',
    subtitle: 'Closing Exhibition Plate',
    description: 'You walk above it. It works beneath you — the full vertical cross-section of Nova City in 2100.',
    category: 'exhibition',
    tag: 'EXHIBITION / CLOSING',
  },
]

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Plates' },
  { id: 'systems', label: 'Six Systems' },
  { id: 'planner', label: '2100 Planner' },
  { id: 'timeline', label: '24h Timeline' },
  { id: 'archive', label: 'Archive Layers' },
  { id: 'exhibition', label: 'Exhibition' },
]
