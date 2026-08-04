interface WelcomeStepProps {
  onStart: () => void
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/20">
        <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
        </svg>
      </div>

      <h1 className="mb-3 text-center text-3xl font-bold tracking-tight">
        Lens Profile Analyzer
      </h1>
      <p className="mb-10 max-w-sm text-center text-base leading-relaxed text-slate-400">
        Test your sunglasses&apos; tint, brightness, and polarization — no camera needed.
        Just look at your screen through your lenses.
      </p>

      <div className="mb-10 w-full max-w-sm space-y-4">
        <div className="flex items-start gap-3 rounded-xl bg-slate-900 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-sm font-bold text-amber-400">1</span>
          <div>
            <p className="font-medium text-slate-200">Brightness & VLT</p>
            <p className="text-sm text-slate-500">Match screen brightness to estimate light transmission</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl bg-slate-900 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-sm font-bold text-amber-400">2</span>
          <div>
            <p className="font-medium text-slate-200">Color Shift</p>
            <p className="text-sm text-slate-500">Adjust colors until the screen looks white through your lenses</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl bg-slate-900 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-sm font-bold text-amber-400">3</span>
          <div>
            <p className="font-medium text-slate-200">Polarization</p>
            <p className="text-sm text-slate-500">Tilt your glasses to check for polarization</p>
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-sm rounded-2xl bg-amber-400 px-8 py-4 text-lg font-semibold text-slate-950 transition active:scale-[0.98] hover:bg-amber-300"
      >
        Get Started
      </button>

      <p className="mt-6 max-w-xs text-center text-xs text-slate-600">
        For best results, use in a well-lit room and set your phone brightness to maximum.
      </p>
    </div>
  )
}
