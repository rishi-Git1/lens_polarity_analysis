import type { CalibrationData, LensProfile } from '../types'

const REFERENCE_WHITE = { r: 255, g: 255, b: 255 }

function estimateVLT(brightnessAdjustment: number): number {
  if (brightnessAdjustment <= 0) {
    // Dimming the screen suggests lighter lenses or comfortable at reference white
    return Math.round(Math.max(43, Math.min(100, 100 + brightnessAdjustment * 0.3)))
  }
  const normalized = brightnessAdjustment / 100
  const vlt = 100 * Math.pow(1 - normalized, 1.3)
  return Math.round(Math.max(3, Math.min(100, vlt)))
}

function getIsoCategory(vlt: number): { category: number; label: string } {
  if (vlt >= 80) return { category: 0, label: 'Category 0 — Very light tint' }
  if (vlt >= 43) return { category: 1, label: 'Category 1 — Light tint' }
  if (vlt >= 18) return { category: 2, label: 'Category 2 — Medium tint' }
  if (vlt >= 8) return { category: 3, label: 'Category 3 — Dark tint' }
  return { category: 4, label: 'Category 4 — Very dark tint' }
}

function classifyTint(r: number, g: number, b: number): {
  category: string
  description: string
  swatch: string
} {
  const delta = {
    r: r - REFERENCE_WHITE.r,
    g: g - REFERENCE_WHITE.g,
    b: b - REFERENCE_WHITE.b,
  }

  const lensR = Math.max(0, Math.min(255, REFERENCE_WHITE.r - delta.r))
  const lensG = Math.max(0, Math.min(255, REFERENCE_WHITE.g - delta.g))
  const lensB = Math.max(0, Math.min(255, REFERENCE_WHITE.b - delta.b))

  const max = Math.max(lensR, lensG, lensB)
  const min = Math.min(lensR, lensG, lensB)
  const saturation = max === 0 ? 0 : (max - min) / max

  if (saturation < 0.08) {
    const gray = Math.round((lensR + lensG + lensB) / 3)
    return {
      category: 'Neutral Gray',
      description: 'Balanced, color-neutral tint with minimal hue shift. Ideal for true color perception.',
      swatch: `rgb(${gray}, ${gray}, ${gray})`,
    }
  }

  if (lensG > lensR * 1.05 && lensG > lensB * 1.05) {
    return {
      category: 'G-15 Green',
      description: 'Classic green-gray tint (like Ray-Ban G-15). Enhances contrast while reducing eye strain.',
      swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
    }
  }

  if (lensR > lensB * 1.15 && lensG > lensB * 0.9) {
    if (lensR > lensG * 1.1) {
      return {
        category: 'Rose / Pink',
        description: 'Warm rose tint that enhances depth perception and reduces blue-light glare.',
        swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
      }
    }
    return {
      category: 'Warm Brown / Copper',
      description: 'Amber or copper tint that boosts contrast in variable light and enhances warm tones.',
      swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
    }
  }

  if (lensB > lensR * 1.05 && lensB > lensG * 1.05) {
    return {
      category: 'Cool Blue / Gray-Blue',
      description: 'Cool-toned tint that reduces glare and is popular for water and snow activities.',
      swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
    }
  }

  if (lensR > lensG && lensG > lensB) {
    return {
      category: 'Warm Brown / Copper',
      description: 'Warm amber tint that enhances contrast in hazy or overcast conditions.',
      swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
    }
  }

  return {
    category: 'Custom / Mixed Tint',
    description: 'A unique tint profile that doesn\'t match standard categories. May be a specialty or gradient lens.',
    swatch: `rgb(${lensR}, ${lensG}, ${lensB})`,
  }
}

function getUseCases(isoCategory: number, vlt: number): string[] {
  const cases: string[] = []

  if (isoCategory <= 1) {
    cases.push('Fashion & everyday wear')
    cases.push('Low-light and overcast conditions')
  }
  if (isoCategory === 2) {
    cases.push('General outdoor use')
    cases.push('Driving in daylight')
    cases.push('Sports in moderate sun')
  }
  if (isoCategory === 3) {
    cases.push('Bright sunlight & beach')
    cases.push('Mountain & high-altitude glare')
    cases.push('Water sports (with polarization)')
  }
  if (isoCategory >= 4) {
    cases.push('Extreme glare environments only')
    cases.push('High-altitude mountaineering')
    cases.push('NOT suitable for driving')
  }

  if (vlt >= 18 && vlt <= 43) {
    cases.push('Safe for daytime driving (check local regulations)')
  }

  return cases
}

function getRecommendations(
  isoCategory: number,
  vlt: number,
  polarizationDetected: boolean | null,
  tintCategory: string,
): LensProfile['recommendations'] {
  let driving: string
  if (isoCategory >= 4) {
    driving = 'Not recommended for driving — lenses are too dark for road visibility.'
  } else if (isoCategory === 3) {
    driving = 'Suitable for bright daylight driving. Avoid at dusk, dawn, or in tunnels.'
  } else if (isoCategory === 2) {
    driving = 'Good for daytime driving in most conditions.'
  } else {
    driving = 'Light enough for driving, but limited glare reduction in bright sun.'
  }

  let sports: string
  if (polarizationDetected) {
    sports = 'Excellent for water sports, skiing, and fishing — polarization cuts surface glare.'
  } else if (isoCategory >= 2) {
    sports = 'Good sun protection for running, cycling, and general outdoor sports.'
  } else {
    sports = 'Better suited for casual wear than intense outdoor sports.'
  }

  let screens: string
  if (tintCategory.includes('Brown') || tintCategory.includes('Copper')) {
    screens = 'Warm tint may slightly improve screen readability outdoors.'
  } else if (tintCategory.includes('Blue') || tintCategory.includes('Green')) {
    screens = 'Cool/green tints can make LCD screens appear slightly tinted.'
  } else if (tintCategory.includes('Rose')) {
    screens = 'Rose tint generally works well with digital screens.'
  } else {
    screens = 'Neutral tint provides the most accurate screen color perception.'
  }

  if (polarizationDetected) {
    screens += ' Note: polarized lenses may create rainbow patterns on LCD/LED screens.'
  }

  let general: string
  if (vlt < 18) {
    general = `These are dark lenses (${vlt}% VLT) — best for bright, sunny days.`
  } else if (vlt < 43) {
    general = `Versatile medium tint (${vlt}% VLT) suitable for most daily outdoor use.`
  } else {
    general = `Light tint (${vlt}% VLT) — subtle protection with minimal color change.`
  }

  return { driving, sports, screens, general }
}

export function analyzeLens(data: CalibrationData): LensProfile {
  const vltPercent = estimateVLT(data.brightnessAdjustment)
  const { category: isoCategory, label: categoryLabel } = getIsoCategory(vltPercent)
  const tint = classifyTint(data.matchedR, data.matchedG, data.matchedB)

  const rgbDelta = {
    r: data.matchedR - REFERENCE_WHITE.r,
    g: data.matchedG - REFERENCE_WHITE.g,
    b: data.matchedB - REFERENCE_WHITE.b,
  }

  const polarizationStatus: LensProfile['polarizationStatus'] =
    data.polarizationDetected === null
      ? 'unknown'
      : data.polarizationDetected
        ? 'detected'
        : 'not_detected'

  return {
    vltPercent,
    isoCategory,
    categoryLabel,
    tintCategory: tint.category,
    tintDescription: tint.description,
    rgbDelta,
    polarizationStatus,
    useCases: getUseCases(isoCategory, vltPercent),
    recommendations: getRecommendations(
      isoCategory,
      vltPercent,
      data.polarizationDetected,
      tint.category,
    ),
    tintSwatch: tint.swatch,
  }
}
