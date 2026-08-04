export type WizardStep = 'welcome' | 'brightness' | 'color' | 'polarization' | 'results'

export interface CalibrationData {
  /** -100 (dimmer) to +100 (brighter), 0 = reference white */
  brightnessAdjustment: number
  matchedR: number
  matchedG: number
  matchedB: number
  polarizationDetected: boolean | null
}

export interface LensProfile {
  vltPercent: number
  isoCategory: number
  categoryLabel: string
  tintCategory: string
  tintDescription: string
  rgbDelta: { r: number; g: number; b: number }
  polarizationStatus: 'detected' | 'not_detected' | 'unknown'
  useCases: string[]
  recommendations: {
    driving: string
    sports: string
    screens: string
    general: string
  }
  tintSwatch: string
}
