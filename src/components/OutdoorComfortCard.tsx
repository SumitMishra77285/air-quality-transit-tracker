import { Gauge } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function OutdoorComfortCard() {
  const { state } = useAppContext();
  const { airQuality, weather } = state;

  if (!airQuality && !weather) return null;

  let score = 100;
  const aqi = airQuality?.usAqi;
  if (aqi !== null && aqi !== undefined) {
    if (aqi > 200) score -= 55;
    else if (aqi > 150) score -= 40;
    else if (aqi > 100) score -= 25;
    else if (aqi > 50) score -= 10;
  }

  const temp = weather?.temperatureC;
  if (temp !== null && temp !== undefined) {
    if (temp > 38 || temp < 4) score -= 20;
    else if (temp > 32 || temp < 10) score -= 10;
  }

  const wind = weather?.windSpeedKmh;
  if (wind !== null && wind !== undefined && wind > 30) {
    score -= 10;
  }

  const cond = weather?.conditionLabel.toLowerCase() ?? '';
  if (cond.includes('rain') || cond.includes('thunder') || cond.includes('snow')) {
    score -= 15;
  }

  score = Math.max(5, Math.min(100, score));

  let verdict = 'Great for outdoor walking & transit';
  let pillClass = 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200';
  if (score < 45) {
    verdict = 'Poor outdoor conditions — prefer enclosed transit';
    pillClass = 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200';
  } else if (score < 70) {
    verdict = 'Fair — keep outdoor waits brief';
    pillClass = 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200';
  }

  return (
    <section
      aria-labelledby="comfort-score-heading"
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800/90 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <h2 id="comfort-score-heading" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Outdoor Comfort Score
          </h2>
        </div>
        <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          {score}
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/100</span>
        </span>
      </div>

      <p className={`mt-2.5 inline-block rounded-full px-3 py-1 text-xs font-semibold ${pillClass}`}>
        {verdict}
      </p>
    </section>
  );
}