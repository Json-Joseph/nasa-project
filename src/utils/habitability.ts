import type { Planet } from '@/types'

export type HabitabilityResult = {
  score: number
  verdict: 'habitable' | 'marginal' | 'uninhabitable'
  reasons: string[]
}

/** Heuristic analysis for kids — not scientific colonization modeling */
export function analyzeHabitability(p: Pick<Planet, 'temperature' | 'gravity' | 'hasWater' | 'oxygenLevel' | 'name'>): HabitabilityResult {
  const reasons: string[] = []
  let score = 50

  const temp = p.temperature.toLowerCase()
  if (temp.includes('earth') || temp.includes('15°c') || temp.includes('20°c')) {
    score += 20
    reasons.push('Temperature range sounds Earth-like.')
  } else if (temp.includes('-') && !temp.includes('15')) {
    const n = parseInt(temp, 10)
    if (!Number.isNaN(n) && n < -50) {
      score -= 25
      reasons.push('Very cold conditions would need strong habitats.')
    }
  }
  if (temp.includes('400') || temp.includes('462') || temp.includes('hot')) {
    score -= 35
    reasons.push('Extreme heat is dangerous for humans without protection.')
  }

  const g = p.gravity.toLowerCase()
  const gNum = parseFloat(g)
  if (!Number.isNaN(gNum)) {
    if (gNum >= 8 && gNum <= 12) {
      score += 15
      reasons.push('Gravity is close to Earth — easier for humans long-term.')
    } else if (gNum < 3) {
      score -= 10
      reasons.push('Low gravity weakens bones unless astronauts exercise a lot.')
    } else if (gNum > 15) {
      score -= 15
      reasons.push('High gravity is exhausting and hard on the heart.')
    }
  }

  if (p.hasWater) {
    score += 15
    reasons.push('Water is a big plus for life support and fuel.')
  } else {
    score -= 10
    reasons.push('Little or no surface water makes living harder.')
  }

  const oxy = (p.oxygenLevel ?? '').replace('%', '').trim()
  const o = parseFloat(oxy)
  if (!Number.isNaN(o)) {
    if (o >= 15 && o <= 25) {
      score += 20
      reasons.push('Breathable oxygen range similar to Earth.')
    } else if (o < 1) {
      score -= 20
      reasons.push('Almost no oxygen — you would need a sealed suit or habitat.')
    }
  } else if (p.name === 'Earth') {
    score += 20
    reasons.push('Earth has the right oxygen for humans.')
  }

  const clamped = Math.max(0, Math.min(100, Math.round(score)))
  let verdict: HabitabilityResult['verdict'] = 'marginal'
  if (clamped >= 70) verdict = 'habitable'
  else if (clamped < 40) verdict = 'uninhabitable'

  if (reasons.length === 0) reasons.push('We need more data — always check with real science missions!')

  return { score: clamped, verdict, reasons }
}

export function buildPlanetLifeVerdict(params: {
  sizeFactor: number
  tempKelvin: number
  atmosphere: string
}): { life: 'unlikely' | 'maybe' | 'possible'; detail: string } {
  const { sizeFactor, tempKelvin, atmosphere } = params
  let life: 'unlikely' | 'maybe' | 'possible' = 'maybe'
  let detail = ''

  const habitableTemp = tempKelvin > 200 && tempKelvin < 400
  const hasVolatiles = /co2|n2|h2o|o2|ch4/i.test(atmosphere)

  if (!habitableTemp) {
    life = 'unlikely'
    detail = 'Temperature is extreme for life as we know it.'
  } else if (sizeFactor < 0.3) {
    life = 'unlikely'
    detail = 'Very small worlds struggle to hold an atmosphere.'
  } else if (hasVolatiles && habitableTemp) {
    life = 'possible'
    detail = 'Interesting chemistry and mild temperatures — life might find a way (hypothetically).'
  } else {
    life = 'maybe'
    detail = 'Some ingredients are here, but it is still a guess — scientists keep searching!'
  }

  return { life, detail }
}
