export interface System {
  id: string
  name: string
  label: string
  headline: string
  description: string
  color: string
}

export const systems: System[] = [
  {
    id: 'water',
    name: 'Water Network',
    label: '01 / WATER NETWORK',
    headline: 'Every drop has a route.',
    description: 'Explore the hidden network that moves water through reservoirs, pipes, treatment facilities and homes.',
    color: '#35A9FF',
  },
  {
    id: 'power',
    name: 'Electricity Grid',
    label: '02 / ELECTRICITY GRID',
    headline: 'Power never travels alone.',
    description: 'Discover how substations, transmission networks and distribution lines deliver electricity across a city.',
    color: '#F07838',
  },
  {
    id: 'mobility',
    name: 'Mobility',
    label: '03 / TRANSPORT NETWORK',
    headline: 'The city has another road system.',
    description: 'Go beneath the streets to discover metro lines, underground passages and transport connections.',
    color: '#80634C',
  },
  {
    id: 'connectivity',
    name: 'Connectivity',
    label: '04 / DIGITAL NETWORK',
    headline: 'The invisible information highway.',
    description: 'Explore the cables, communication networks and connections that keep the modern city online.',
    color: '#35A9FF',
  },
  {
    id: 'waste',
    name: 'Waste System',
    label: '05 / WASTE SYSTEM',
    headline: 'Where everything goes.',
    description: 'Follow the hidden pathways that move wastewater, stormwater and urban waste away from the surface.',
    color: '#789B70',
  },
  {
    id: 'climate',
    name: 'Climate',
    label: '06 / URBAN CLIMATE',
    headline: 'The ground has a temperature.',
    description: 'Discover how underground environments, heat, soil and water influence the conditions above.',
    color: '#F07838',
  },
]