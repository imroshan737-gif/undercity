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

export const defaultPopulation: Population | null = null
export const defaultGoal: Goal | null = null
export const defaultPriority: Priority | null = null

// One weak point per case (27 total). Key format: "{pop}-{goal}-{priority}"
export const weakPoints: Record<string, string> = {
  // 2M
  '2m-carbon-transit': 'Rooftop solar covers only part of the daytime load, so the tram still draws from the grid at night.',
  '2m-carbon-green': 'Solar output falls on cloudy days, while the parks need irrigation that the grid has to power.',
  '2m-carbon-energy': 'The ridge turbines need maintenance crews and a road up the ridge, and a storm can stop them for days.',
  '2m-water-transit': 'The tram substation also powers the water pumps, so one grid fault stops both transit and supply.',
  '2m-water-green': 'Parks use the most water in summer, and the reservoir drops faster than the city refills it.',
  '2m-water-energy': 'The treatment plant needs steady power, so a lull in the turbines can cut water pressure.',
  '2m-heat-transit': 'The pale roofs reflect heat onto the streets, and the tram stop sits in full sun.',
  '2m-heat-green': "New trees take years to shade the streets, so the cooling arrives late in the city's life.",
  '2m-heat-energy': 'The cooling walkways need power on hot evenings, which is when the wind turbines are often still.',

  // 8M
  '8m-carbon-transit': 'Rooftop solar covers only part of the evening peak, so the metro still falls back on fossil power.',
  '8m-carbon-green': 'The park canopies shade nearby roofs and cut their solar output, and 40 trees need irrigation in dry months.',
  '8m-carbon-energy': 'The hill turbines send power down long lines that lose some of it before it reaches the city.',
  '8m-water-transit': 'The river is the only water source, so a drought cuts intake just when transit and cooling need the most.',
  '8m-water-green': 'The reclamation pond only works if wastewater flow stays steady, and parks compete with homes for the same supply.',
  '8m-water-energy': 'The treatment plant needs continuous power, and hill turbines cannot guarantee it on still days.',
  '8m-heat-transit': 'The shaded walkways run only along the river, so the metro line and the motorway stay hot.',
  '8m-heat-green': 'Shade covers the riverfront, but the inland districts have few trees and reach dangerous heat first.',
  '8m-heat-energy': 'Pergola shade does not cool the air, and all six turbines feed a single line into the grid.',

  // 20M
  '20m-carbon-transit': 'Metro demand peaks in the same hour the solar output drops, so the trains need more backup than the panels provide.',
  '20m-carbon-green': 'Sixty trees and a 12 km green strip need more water than the solar-powered pumps can supply in a dry summer.',
  '20m-carbon-energy': 'Eight distant turbines feed a grid that cannot carry the evening peak, so the city centre loses power first.',
  '20m-water-transit': 'Two reclamation basins cannot supply 20 million people, so the metro cooling and household taps compete for the river.',
  '20m-water-green': 'The riverside park draws from the same supply as the 40-storey towers, so the park is cut first in a drought.',
  '20m-water-energy': 'The water plant depends on five turbines and the grid, and a grid trip stops the plant within hours.',
  '20m-heat-transit': 'Pale towers reflect heat down the metro canyons, so the trains run through the hottest streets.',
  '20m-heat-green': 'The arcades cool the main streets, but the dense towers trap heat in the courtyards between them.',
  '20m-heat-energy': 'The arcade fans and pumps need the most power at the hour when the turbines are at their lowest.',
}

const goalShort: Record<Goal, string> = {
  'carbon-neutral': 'carbon',
  'water-secure': 'water',
  'heat-resilient': 'heat',
}

const priorityShort: Record<Priority, string> = {
  'fast-transit': 'transit',
  'green-space': 'green',
  'cheap-energy': 'energy',
}

export function getWeakPoint(population: Population, goal: Goal, priority: Priority): string {
  const key = `${population.toLowerCase()}-${goalShort[goal]}-${priorityShort[priority]}`
  return weakPoints[key] ?? 'Every system depends on the next; watch the weakest link.'
}