import type { CSSProperties } from 'react'

interface BrightnessStepProps {
  adjustment: number
  onChange: (value: number) => void
  onNext: () => void
  onBack: () => void
}

function estimateVLTPreview(adjustment: number): number {
  if (adjustment <= 0) {
    return Math.round(Math.max(43, Math.min(100, 100 + adjustment * 0.3)))
  }
  const normalized = adjustment / 100
  return Math.round(Math.max(3, Math.min(100, 100 * Math.pow(1 - normalized, 1.3))))
}

function getScreenStyle(adjustment: number): CSSProperties {
  if (adjustment > 0) {
    return {
      backgroundColor: 'rgb(255, 255, 255)',
      filter: `brightness(${1 + adjustment / 50})`,
    }
  }
  const level = 100 + adjustment
  const v = Math.round(Math.max(0, level) * 2.55)
  return {
    backgroundColor: `rgb(${v}, ${v}, ${v})`,
    filter: 'none',
  }
}

function getLabelTextClass(adjustment: number): string {
  if (adjustment > 20) return 'text-slate-700'
  if (adjustment > -40) return 'text-slate-600'
  return 'text-slate-400'
}

export function BrightnessStep({ adjustment, onChange, onNext, onBack }: BrightnessStepProps) {
  const vltPreview = estimateVLTPreview(adjustment)
  const screenStyle = getScreenStyle(adjustment)

  return (
    <div className="flex flex-1 flex-col">
      <div
        className="relative flex-1 transition-all duration-150"
        style={screenStyle}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p className={`text-center text-sm font-medium px-6 ${getLabelTextClass(adjustment)}`}>
            Look at this white field through your sunglasses
          </p>
        </div>
      </div>

      <div className="space-y-5 bg-slate-900 px-6 py-6">
        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Brightness Calibration</h2>
            <span className="text-sm font-mono text-amber-400">~{vltPreview}% VLT</span>
          </div>
          <p className="text-sm text-slate-400">
            Start at the center (reference white). Slide brighter if lenses look too dark, or dimmer if too bright.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
            Brightness Match
          </label>
          <input
            type="range"
            min={-100}
            max={100}
            value={adjustment}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-600">
            <span>Dimmer</span>
            <span className="text-slate-500">Reference white</span>
            <span>Brighter</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 rounded-xl border border-slate-700 py-3.5 font-medium text-slate-300 transition active:scale-[0.98] hover:bg-slate-800"
          >
            Back
          </button>
          <button
            onClick={onNext}
            className="flex-[2] rounded-xl bg-amber-400 py-3.5 font-semibold text-slate-950 transition active:scale-[0.98] hover:bg-amber-300"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
