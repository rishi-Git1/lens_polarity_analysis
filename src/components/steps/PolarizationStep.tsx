interface PolarizationStepProps {
  detected: boolean | null
  onChange: (value: boolean) => void
  onNext: () => void
  onBack: () => void
}

export function PolarizationStep({ detected, onChange, onNext, onBack }: PolarizationStepProps) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="relative flex-1 overflow-hidden">
        <div className="polarization-pattern absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 px-6">
          <div className="animate-pulse-ring mb-4 rounded-full border-2 border-white/30 p-6">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644l3.181-3.183" />
            </svg>
          </div>
          <p className="max-w-xs text-center text-sm font-medium text-white drop-shadow-lg">
            Tilt your phone or rotate your glasses. Do the stripes dramatically dim or disappear?
          </p>
        </div>
      </div>

      <div className="space-y-5 bg-slate-900 px-6 py-6">
        <div>
          <h2 className="text-lg font-semibold">Polarization Check</h2>
          <p className="text-sm text-slate-400">
            Polarized lenses block light at certain angles, causing a blackout effect on this pattern.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onChange(true)}
            className={`rounded-xl border-2 py-4 font-semibold transition active:scale-[0.98] ${
              detected === true
                ? 'border-emerald-400 bg-emerald-400/10 text-emerald-400'
                : 'border-slate-700 text-slate-400 hover:bg-slate-800'
            }`}
          >
            Yes, they dimmed
          </button>
          <button
            onClick={() => onChange(false)}
            className={`rounded-xl border-2 py-4 font-semibold transition active:scale-[0.98] ${
              detected === false
                ? 'border-slate-400 bg-slate-400/10 text-slate-300'
                : 'border-slate-700 text-slate-400 hover:bg-slate-800'
            }`}
          >
            No change
          </button>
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
            disabled={detected === null}
            className="flex-[2] rounded-xl bg-amber-400 py-3.5 font-semibold text-slate-950 transition active:scale-[0.98] hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            View Results
          </button>
        </div>
      </div>
    </div>
  )
}
