interface BrightnessStepProps {
  compensation: number
  onChange: (value: number) => void
  onNext: () => void
  onBack: () => void
}

function estimateVLTPreview(compensation: number): number {
  const normalized = compensation / 100
  return Math.round(Math.max(3, Math.min(100, 100 * Math.pow(1 - normalized, 1.4))))
}

export function BrightnessStep({ compensation, onChange, onNext, onBack }: BrightnessStepProps) {
  const screenBrightness = 100 - compensation * 0.85
  const vltPreview = estimateVLTPreview(compensation)

  return (
    <div className="flex flex-1 flex-col">
      <div
        className="relative flex-1 transition-colors duration-150"
        style={{ backgroundColor: `rgb(${Math.round(screenBrightness * 2.55)}, ${Math.round(screenBrightness * 2.55)}, ${Math.round(screenBrightness * 2.55)})` }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p className={`text-center text-sm font-medium px-6 ${screenBrightness > 50 ? 'text-slate-600' : 'text-slate-400'}`}>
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
            Adjust until the screen looks comfortably neutral through your lenses.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
            Lens Darkness Compensation
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={compensation}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-600">
            <span>Clear lenses</span>
            <span>Very dark</span>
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
