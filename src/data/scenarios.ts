export interface Scenario {
  id: string
  title: string
  description: string
  impacts: string[]
  affectedNodes: string[]
}

export const scenarios: Scenario[] = [
  {
    id: 'power-failure',
    title: 'POWER FAILURE',
    description: 'A major transmission substation fault.',
    impacts: ['Metro transport signals down', 'Digital data center blackout', 'Water pump station halt'],
    affectedNodes: ['mobility', 'connectivity', 'water'],
  },
  {
    id: 'water-leak',
    title: 'WATER PIPELINE LEAK',
    description: 'Primary distribution main structural breach.',
    impacts: ['Reduced pressure to district', 'Ground saturation risk', 'Infrastructure access restricted'],
    affectedNodes: ['waste', 'climate'],
  },
  {
    id: 'outage',
    title: 'COMMUNICATION OUTAGE',
    description: 'Fiber-optic trunk line severing.',
    impacts: ['Automated control loss', 'Signaling synchronization error', 'Emergency services lag'],
    affectedNodes: ['mobility', 'power'],
  },
  {
    id: 'flooding',
    title: 'FLOODING',
    description: 'Storm drainage system capacity overflow.',
    impacts: ['Metro tunnel ingress', 'Surface street closure', 'Electrical short circuit risk'],
    affectedNodes: ['mobility', 'power', 'waste'],
  },
  {
    id: 'disruption',
    title: 'METRO DISRUPTION',
    description: 'Tunnel obstruction due to structural failure.',
    impacts: ['Traffic congestion surge', 'Maintenance crew bottleneck', 'Emergency access delay'],
    affectedNodes: ['mobility', 'climate'],
  },
]
