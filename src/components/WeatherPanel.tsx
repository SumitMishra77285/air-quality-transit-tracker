import { CloudSun, Droplets, Thermometer, Wind } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function WeatherPanel() {
  const { state } = useAppContext();
  const { weather, weatherLoading, weatherError } = state;

  return (
    <section
      aria-labelledby="weather-heading"
      aria-live="polite"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CloudSun className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <h2 id="weather-heading" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Local Weather &amp; 5-Day Outlook
          </h2>
        </div>
        {weather && (
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
            {weather.conditionLabel}
          </span>
        )}
      </div>

      {weatherError && (
        <div role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          {weatherError}
        </div>
      )}

      {weatherLoading && !weather ? (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 animate-pulse" aria-busy="true">
          <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-700" />
          <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-700" />
          <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-700" />
          <div className="h-16 rounded-xl bg-slate-100 dark:bg-slate-700" />
        </div>
      ) : (
        <>
          <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/50">
              <dt className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                Temperature
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {weather?.temperatureC !== null && weather?.temperatureC !== undefined
                  ? `${weather.temperatureC.toFixed(1)} °C`
                  : '—'}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/50">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Feels Like</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {weather?.feelsLikeC !== null && weather?.feelsLikeC !== undefined
                  ? `${weather.feelsLikeC.toFixed(1)} °C`
                  : '—'}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/50">
              <dt className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                Humidity
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {weather?.humidityPct !== null && weather?.humidityPct !== undefined
                  ? `${String(Math.round(weather.humidityPct))}%`
                  : '—'}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/50">
              <dt className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Wind className="h-3.5 w-3.5" aria-hidden="true" />
                Wind
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {weather?.windSpeedKmh !== null && weather?.windSpeedKmh !== undefined
                  ? `${weather.windSpeedKmh.toFixed(1)} km/h`
                  : '—'}
              </dd>
            </div>
          </dl>

          {weather?.daily && weather.daily.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-slate-700 sm:grid-cols-5">
              {weather.daily.map((day) => {
                const label = new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, {
                  weekday: 'short',
                });
                return (
                  <div
                    key={day.date}
                    className="rounded-lg bg-slate-50 px-2.5 py-2 text-center text-xs dark:bg-slate-900/50"
                  >
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{label}</p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {day.conditionLabel}
                    </p>
                    <p className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                      {day.tempMaxC !== null ? `${Math.round(day.tempMaxC)}°` : '—'} /{' '}
                      <span className="text-slate-500 dark:text-slate-400">
                        {day.tempMinC !== null ? `${Math.round(day.tempMinC)}°` : '—'}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}