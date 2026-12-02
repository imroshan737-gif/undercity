export interface NetworkNode {
  id: string
  name: string
  label: string
  color: string
  description: string
  dependencies: string[]
  dependents: string[]
  failureConsequence: string
}

export const networkNodes: NetworkNode[] = [
  {
    id: 'water',
    name: 'Water Network',
    label: 'WATER',
    color: '#35A9FF',
    description: 'Moves freshwater across reservoirs, treatment facilities, and distribution pipelines to homes and industry.',
    dependencies: ['Electricity Grid', 'Digital Network', 'Waste System', 'Urban Climate'],
    dependents: ['Waste System', 'Urban Climate', 'Electricity Grid'],
    failureConsequence: 'Loss of clean water supply, cooling failure for energy and data systems, and sewer system stagnation.',
  },
  {
    id: 'energy',
    name: 'Electricity Grid',
    label: 'ENERGY',
    color: '#F07838',
    description: 'Powers water pumps, metro signaling, digital data centers, and city lighting continuously.',
    dependencies: ['Digital Network', 'Water Network', 'Transport Network'],
    dependents: ['Water Network', 'Digital Network', 'Transport Network'],
    failureConsequence: 'Cascading shutdown of metro transport, digital communication loss, and pump station outages.',
  },
  {
    id: 'connectivity',
    name: 'Digital Network',
    label: 'CONNECTIVITY',
    color: '#35A9FF',
    description: 'High-speed fiber optics providing sensor monitoring, grid automation, and communication across infrastructure.',
    dependencies: ['Electricity Grid'],
    dependents: ['Transport Network', 'Electricity Grid', 'Water Network'],
    failureConsequence: 'Loss of automated grid management, signaling failure on transit routes, and telemetry blackouts.',
  },
  {
    id: 'mobility',
    name: 'Transport Network',
    label: 'MOBILITY',
    color: '#80634C',
    description: 'Underground metro lines, service tunnels, and subterranean transit hubs enabling human flow.',
    dependencies: ['Electricity Grid', 'Digital Network', 'Waste System'],
    dependents: ['Urban Climate', 'Waste System', 'Electricity Grid'],
    failureConsequence: 'Surface congestion surge, delayed maintenance crew access to subterranean utility vaults.',
  },
  {
    id: 'waste',
    name: 'Waste System',
    label: 'WASTE',
    color: '#789B70',
    description: 'Sub-surface storm drainage, sewer interceptors, and effluent processing channels.',
    dependencies: ['Water Network', 'Transport Network', 'Urban Climate'],
    dependents: ['Urban Climate', 'Water Network', 'Transport Network'],
    failureConsequence: 'Subterranean flooding, contaminated groundwater runoff, and structural soil erosion.',
  },
  {
    id: 'climate',
    name: 'Urban Climate',
    label: 'CLIMATE',
    color: '#F07838',
    description: 'Subterranean thermal dissipation, heat island regulation, and soil layer balance.',
    dependencies: ['Water Network', 'Waste System', 'Infrastructure'],
    dependents: ['Electricity Grid', 'Transport Network', 'Water Network'],
    failureConsequence: 'Excessive tunnel heat accumulation, cable insulation degradation, and thermal ground shifts.',
  },
]

export interface ConnectionLink {
  from: string
  to: string
}

export const networkLinks: ConnectionLink[] = [
  { from: 'water', to: 'energy' },
  { from: 'energy', to: 'connectivity' },
  { from: 'connectivity', to: 'mobility' },
  { from: 'water', to: 'waste' },
  { from: 'climate', to: 'water' },
  { from: 'mobility', to: 'energy' },
  { from: 'climate', to: 'waste' },
  { from: 'waste', to: 'mobility' },
  { from: 'climate', to: 'mobility' },
]
