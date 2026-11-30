import { Flame } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function SeasonalContext() {
  const { state } = useAppContext();
  const { activeLocation, airQuality } = state;
  if (!airQuality) return null;

  const month = new Date().getMonth() + 1;
  const isNorthIndia =
    activeLocation.latitude >= 25 &&
    activeLocation.latitude <= 34 &&
    activeLocation.longitude >= 73 &&
    activeLocation.longitude <= 85;

  const pm25 = airQuality.pollutants.pm25;
  const pm10 = airQuality.pollutants.pm10;
  const ratio = pm25 !== null && pm10 !== null && pm10 > 0 ? pm25 / pm10 : null;

  const drivers: string[] = [];
  if (isNorthIndia && (month >= 10 || month <= 2)) {
    drivers.push('Winter temperature inversion traps emissions near ground level; seasonal biomass/stubble smoke and local heating often elevate PM2.5.');
  } else if (month >= 4 && month <= 7) {
    drivers.push('Strong sunlight accelerates ground-level ozone (O₃) formation from vehicle exhaust, alongside dry windblown dust.');
  } else {
    drivers.push('Primary urban drivers include commuter traffic corridors, construction dust, and regional industrial emissions.');
  }

  let ratioNote = 'Fine vs. coarse particle balance is unavailable.';
  if (ratio !== null) {
    if (ratio >= 0.6) {
      ratioNote = `PM2.5/PM10 ratio is ${(ratio * 100).toFixed(0)}% — dominated by fine combustion/smoke particles (traffic, biomass).`;
    } else {
      ratioNote = `PM2.5/PM10 ratio is ${(ratio * 100).toFixed(0)}% — significant coarse dust component (road dust, construction).`;
    }
  }

  return (
    <section
      aria-labelledby="seasonal-context-heading"
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800/90 sm:p-5"
    >
      <div className="flex items-center gap-2">
        <Flame className="h-5 w-5 text-orange-500" aria-hidden="true" />
        <h2 id="seasonal-context-heading" className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Seasonal &amp; Source Context
        </h2>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        {drivers[0]}
      </p>
      <p className="mt-2 rounded-xl bg-orange-50/80 p-2.5 text-xs font-medium text-orange-950 dark:bg-orange-950/40 dark:text-orange-200">
        {ratioNote}
      </p>
    </section>
  );
}