export type Population = '2M' | '8M' | '20M'
export type Goal = 'carbon-neutral' | 'water-secure' | 'heat-resilient'
export type Priority = 'fast-transit' | 'green-space' | 'cheap-energy'

export interface PlannerOption<T> {
  value: T
  label: string
  description: string
}

export const populationOptions: PlannerOption<Population>[] = [
  {
    value: '2M',
    label: '2M',
    description: 'Compact city — fewer towers, shorter tunnels',
  },
  {
    value: '8M',
    label: '8M',
    description: 'Balanced metropolis — default configuration',
  },
  {
    value: '20M',
    label: '20M',
    description: 'Megacity — maximum density, longest tunnels',
  },
]

export const goalOptions: PlannerOption<Goal>[] = [
  {
    value: 'carbon-neutral',
    label: 'Carbon-neutral',
    description: 'Geothermal loops, zero-emission energy',
  },
  {
    value: 'water-secure',
    label: 'Water-secure',
    description: 'Dual water mains, reservoir storage',
  },
  {
    value: 'heat-resilient',
    label: 'Heat-resilient',
    description: 'Cool soil bands, green roofs, thermal buffering',
  },
]

export const priorityOptions: PlannerOption<Priority>[] = [
  {
    value: 'fast-transit',
    label: 'Fast transit',
    description: 'Extended metro network, express lines',
  },
  {
    value: 'green-space',
    label: 'Green space',
    description: 'Surface parks, tower planters, roof gardens',
  },
  {
    value: 'cheap-energy',
    label: 'Cheap energy',
    description: 'Extra pylons, substation, distributed generation',
  },
]

export const defaultPopulation: Population = '8M'
export const defaultGoal: Goal = 'water-secure'
export const defaultPriority: Priority = 'fast-transit'

export function getWeakPoint(population: Population, goal: Goal, priority: Priority): string {
  if (population === '2M') {
    return 'Power is oversized for this city; the first risk is cost, not supply.'
  }
  if (population === '8M' && goal === 'water-secure') {
    return 'Water demand peaks before the reservoir is full.'
  }
  if (population === '8M' && goal === 'heat-resilient') {
    return 'Tunnel heat rises faster than the cooling loop can clear it.'
  }
  if (population === '8M' && goal === 'carbon-neutral') {
    return 'Geothermal output is steady, but transit still runs on the old grid.'
  }
  if (population === '20M' && priority === 'fast-transit') {
    return 'Metro load outruns the substation; the first blackout hits the tunnels.'
  }
  if (population === '20M' && priority === 'cheap-energy') {
    return 'Cheap power hides a single point of failure under the central tower.'
  }
  if (population === '20M' && priority === 'green-space') {
    return 'Surface parks need more water than the main can carry.'
  }
  return 'Every system depends on the next; watch the weakest link.'
}