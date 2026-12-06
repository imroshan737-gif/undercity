export interface System {
  id: string
  name: string
  label: string
  headline: string
  description: string
  color: string
  link: string
}

export const systems: System[] = [
  {
    id: 'water',
    name: 'Water Network',
    label: '01 / WATER NETWORK',
    headline: 'Clean water moves through pipes under pressure, 24 hours a day.',
    description: 'Autonomous reservoirs and smart pipes that manage every drop of water for a city of millions.',
    color: '#35A9FF',
    link: 'https://www.xylem.com/en-us/resources/blog-posts/making-waves/rethinking-resilience-how-utilities-are-delivering/',
  },
  {
    id: 'power',
    name: 'Electricity Grid',
    label: '02 / ELECTRICITY GRID',
    headline: 'Renewable grids balance supply and demand in real time.',
    description: 'Renewable power grids that automatically balance supply and demand for 2100 needs.',
    color: '#F07838',
    link: 'https://www.iea.org/reports/modernising-grids-in-the-age-of-electricity',
  },
  {
    id: 'mobility',
    name: 'Mobility',
    label: '03 / TRANSPORT NETWORK',
    headline: 'Subterranean metro and freight tunnels move people and goods without cars.',
    description: 'Hyper-efficient subterranean transit and logistics tunnels moving people and goods instantly.',
    color: '#80634C',
    link: 'https://www.iso.org/transport/smart-city-mobility',
  },
  {
    id: 'connectivity',
    name: 'Connectivity',
    label: '04 / DIGITAL NETWORK',
    headline: 'Fiber optics carry the signals that automate every other system.',
    description: 'The neural network of the city—a high-bandwidth backbone that links all automated services.',
    color: '#35A9FF',
    link: 'https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/',
  },
  {
    id: 'waste',
    name: 'Waste System',
    label: '05 / WASTE SYSTEM',
    headline: 'Pneumatic tubes and treatment channels turn waste into reusable resources.',
    description: 'Advanced pneumatic recycling and repurposing channels that turn city waste into pure resource.',
    color: '#789B70',
    link: 'https://www.worldbank.org/en/programs/tokyo-development-learning-center/brief/what_a_waste_3',
  },
  {
    id: 'climate',
    name: 'Climate',
    label: '06 / URBAN CLIMATE',
    headline: 'Deep geothermal loops pull heat out of the ground and cool the city.',
    description: 'Deep earth heat exchange systems that stabilize temperatures for a sustainable 2100 climate.',
    color: '#F07838',
    link: 'https://unhabitat.org/world-cities-report-2024-cities-and-climate-action',
  },
]
