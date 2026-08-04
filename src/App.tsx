import { useState, useCallback } from 'react'
import type { WizardStep, CalibrationData, LensProfile } from './types'
import { analyzeLens } from './utils/lensAnalyzer'
import { StepIndicator } from './components/StepIndicator'
import { WelcomeStep } from './components/steps/WelcomeStep'
import { BrightnessStep } from './components/steps/BrightnessStep'
import { ColorShiftStep } from './components/steps/ColorShiftStep'
import { PolarizationStep } from './components/steps/PolarizationStep'
import { ResultsStep } from './components/steps/ResultsStep'

const STEPS: WizardStep[] = ['welcome', 'brightness', 'color', 'polarization', 'results']

const INITIAL_DATA: CalibrationData = {
  brightnessCompensation: 0,
  matchedR: 255,
  matchedG: 255,
  matchedB: 255,
  polarizationDetected: null,
}

export default function App() {
  const [step, setStep] = useState<WizardStep>('welcome')
  const [data, setData] = useState<CalibrationData>(INITIAL_DATA)
  const [profile, setProfile] = useState<LensProfile | null>(null)

  const stepIndex = STEPS.indexOf(step)

  const goNext = useCallback(() => {
    const next = STEPS[stepIndex + 1]
    if (next === 'results') {
      setProfile(analyzeLens(data))
    }
    if (next) setStep(next)
  }, [stepIndex, data])

  const goBack = useCallback(() => {
    const prev = STEPS[stepIndex - 1]
    if (prev) setStep(prev)
  }, [stepIndex])

  const restart = useCallback(() => {
    setData(INITIAL_DATA)
    setProfile(null)
    setStep('welcome')
  }, [])

  const updateData = useCallback((partial: Partial<CalibrationData>) => {
    setData((prev) => ({ ...prev, ...partial }))
  }, [])

  return (
    <div className="flex min-h-full flex-col bg-slate-950 text-white">
      {step !== 'welcome' && step !== 'results' && (
        <StepIndicator current={stepIndex} total={STEPS.length - 1} />
      )}

      {step === 'welcome' && <WelcomeStep onStart={goNext} />}
      {step === 'brightness' && (
        <BrightnessStep
          compensation={data.brightnessCompensation}
          onChange={(v) => updateData({ brightnessCompensation: v })}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {step === 'color' && (
        <ColorShiftStep
          r={data.matchedR}
          g={data.matchedG}
          b={data.matchedB}
          onChange={(r, g, b) => updateData({ matchedR: r, matchedG: g, matchedB: b })}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {step === 'polarization' && (
        <PolarizationStep
          detected={data.polarizationDetected}
          onChange={(v) => updateData({ polarizationDetected: v })}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {step === 'results' && profile && (
        <ResultsStep profile={profile} onRestart={restart} />
      )}
    </div>
  )
}
