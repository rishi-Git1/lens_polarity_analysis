import type { LensProfile } from '../../types'

interface ResultsStepProps {
  profile: LensProfile
  onRestart: () => void
}

function MetricBadge({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-xl bg-slate-900 p-4">
      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`text-lg font-semibold ${accent ?? 'text-white'}`}>{value}</p>
    </div>
  )
}

function RecommendationCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="flex gap-3 rounded-xl bg-slate-900/60 p-4">
      <span className="text-xl">{icon}</span>
      <div>
        <p className="mb-0.5 font-medium text-slate-200">{title}</p>
        <p className="text-sm leading-relaxed text-slate-400">{text}</p>
      </div>
    </div>
  )
}

export function ResultsStep({ profile, onRestart }: ResultsStepProps) {
  const polLabel =
    profile.polarizationStatus === 'detected'
      ? 'Polarized'
      : profile.polarizationStatus === 'not_detected'
        ? 'Non-Polarized'
        : 'Unknown'

  const polAccent =
    profile.polarizationStatus === 'detected' ? 'text-emerald-400' : 'text-slate-300'

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 h-20 w-20 rounded-2xl shadow-lg ring-2 ring-white/10"
            style={{ backgroundColor: profile.tintSwatch }}
          />
          <h1 className="text-2xl font-bold">{profile.tintCategory}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{profile.tintDescription}</p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <MetricBadge label="VLT" value={`${profile.vltPercent}%`} accent="text-amber-400" />
          <MetricBadge label="ISO Category" value={`Cat ${profile.isoCategory}`} />
          <MetricBadge label="Polarization" value={polLabel} accent={polAccent} />
          <MetricBadge
            label="Color Delta"
            value={`R${profile.rgbDelta.r >= 0 ? '+' : ''}${profile.rgbDelta.r} G${profile.rgbDelta.g >= 0 ? '+' : ''}${profile.rgbDelta.g} B${profile.rgbDelta.b >= 0 ? '+' : ''}${profile.rgbDelta.b}`}
          />
        </div>

        <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
            {profile.categoryLabel}
          </p>
          <p className="text-sm text-slate-300">{profile.recommendations.general}</p>
        </div>

        <div className="mb-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
            Best For
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.useCases.map((useCase) => (
              <span
                key={useCase}
                className="rounded-full bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-8 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Recommendations
          </h3>
          <RecommendationCard icon="🚗" title="Driving" text={profile.recommendations.driving} />
          <RecommendationCard icon="🏃" title="Sports & Outdoors" text={profile.recommendations.sports} />
          <RecommendationCard icon="📱" title="Screen Use" text={profile.recommendations.screens} />
        </div>

        <button
          onClick={onRestart}
          className="w-full rounded-2xl border border-slate-700 py-4 font-semibold text-slate-300 transition active:scale-[0.98] hover:bg-slate-800"
        >
          Test Another Pair
        </button>

        <p className="mt-4 text-center text-xs text-slate-600">
          Results are estimates based on subjective calibration. Not a substitute for professional lens testing.
        </p>
      </div>
    </div>
  )
}
