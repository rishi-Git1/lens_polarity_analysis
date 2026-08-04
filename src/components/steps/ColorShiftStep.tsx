interface ColorShiftStepProps {
  r: number
  g: number
  b: number
  onChange: (r: number, g: number, b: number) => void
  onNext: () => void
  onBack: () => void
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : { r: 255, g: 255, b: 255 }
}

export function ColorShiftStep({ r, g, b, onChange, onNext, onBack }: ColorShiftStepProps) {
  const bgColor = `rgb(${r}, ${g}, ${b})`
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  const textClass = luminance > 0.5 ? 'text-slate-700' : 'text-slate-300'

  return (
    <div className="flex flex-1 flex-col">
      <div
        className="relative flex-1 transition-colors duration-100"
        style={{ backgroundColor: bgColor }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p className={`text-center text-sm font-medium px-6 ${textClass}`}>
            Adjust until this looks like true white through your sunglasses
          </p>
        </div>
      </div>

      <div className="space-y-4 bg-slate-900 px-6 py-6">
        <div>
          <h2 className="text-lg font-semibold">Color Shift Matching</h2>
          <p className="text-sm text-slate-400">
            Compensate for your lens tint by adjusting the screen color.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="color"
            value={rgbToHex(r, g, b)}
            onChange={(e) => {
              const rgb = hexToRgb(e.target.value)
              onChange(rgb.r, rgb.g, rgb.b)
            }}
            className="h-12 w-12 cursor-pointer rounded-xl border-2 border-slate-700 bg-transparent"
          />
          <div className="flex-1 font-mono text-sm text-slate-400">
            RGB({r}, {g}, {b})
          </div>
        </div>

        {(['r', 'g', 'b'] as const).map((channel) => {
          const labels = { r: 'Red', g: 'Green', b: 'Blue' }
          const colors = { r: 'text-red-400', g: 'text-green-400', b: 'text-blue-400' }
          const value = channel === 'r' ? r : channel === 'g' ? g : b
          return (
            <div key={channel}>
              <div className="mb-1 flex justify-between text-sm">
                <span className={`font-medium ${colors[channel]}`}>{labels[channel]}</span>
                <span className="font-mono text-slate-500">{value}</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={value}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  if (channel === 'r') onChange(v, g, b)
                  else if (channel === 'g') onChange(r, v, b)
                  else onChange(r, g, v)
                }}
                className="w-full"
              />
            </div>
          )
        })}

        <button
          onClick={() => onChange(255, 255, 255)}
          className="w-full rounded-lg border border-slate-700 py-2 text-sm text-slate-400 transition hover:bg-slate-800"
        >
          Reset to White
        </button>

        <div className="flex gap-3 pt-1">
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
