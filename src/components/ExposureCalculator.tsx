import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

type CommuteOption = 'walk' | 'cycle' | 'bus' | 'metro';

const MODE_FACTORS: Record<CommuteOption, { label: string; factor: number; note: string }> = {
  walk: { label: 'Walking', factor: 1.0, note: 'Baseline outdoor breathing rate' },
  cycle: { label: 'Cycling', factor: 1.8, note: 'Higher breathing rate increases intake' },
  bus: { label: 'Bus', factor: 0.65, note: 'Partial shelter from ambient PM2.5' },
  metro: { label: 'Metro / AC Rail', factor: 0.35, note: 'Enclosed cabin + air filtration' },
};

export function ExposureCalculator() {
  const { state } = useAppContext();
  const [minutes, setMinutes] = useState(25);
  const [mode, setMode] = useState<CommuteOption>('bus');

  const pm25 = state.airQuality?.pollutants.pm25;
  if (pm25 === null || pm25 === undefined) return null;

  const selected = MODE_FACTORS[mode];
  const doseScore = (pm25 * (minutes / 60) * selected.factor).toFixed(1);
  const walkScore = (pm25 * (minutes / 60) * MODE_FACTORS.walk.factor).toFixed(1);

  return (
    <section
      aria-labelledby="exposure-calc-heading"
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800/90 sm:p-5"
    >
      <div className="flex items-center gap-2">
        <Calculator className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
        <h2 id="exposure-calc-heading" className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Commute Exposure Estimator
        </h2>
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Compare relative PM2.5 exposure ({pm25.toFixed(1)} µg/m³) by travel mode and duration.
      </p>

      <div className="mt-3 space-y-3">
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
            <label htmlFor="commute-minutes">Trip duration</label>
            <span>{minutes} min</span>
          </div>
          <input
            id="commute-minutes"
            type="range"
            min={5}
            max={90}
            step={5}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-1 w-full accent-sky-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {(Object.keys(MODE_FACTORS) as CommuteOption[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {MODE_FACTORS[key].label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-900/60">
          <div className="flex items-baseline justify-between">
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Estimated intake index ({selected.label}):
            </span>
            <span className="text-lg font-bold text-sky-700 dark:text-sky-400">{doseScore}</span>
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            {selected.note} (vs. {walkScore} walking for {minutes} min).
          </p>
        </div>
      </div>
    </section>
  );
}