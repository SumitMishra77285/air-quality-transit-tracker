import type { AirQualityData, LocationPoint, TransitFeedResult, WeatherData } from '../types';

function csvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export function downloadSiteReportCsv(params: {
  location: LocationPoint;
  airQuality: AirQualityData | null;
  weather: WeatherData | null;
  transit: TransitFeedResult | null;
}): void {
  const { location, airQuality, weather, transit } = params;
  const rows: string[][] = [
    ['Section', 'Metric / Stop', 'Value', 'Details'],
    ['Location', 'City', location.name, `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`],
  ];

  if (weather) {
    rows.push(
      ['Weather', 'Condition', weather.conditionLabel, `Updated ${weather.fetchedAt}`],
      ['Weather', 'Temperature (°C)', weather.temperatureC !== null ? String(weather.temperatureC) : '', `Feels like ${weather.feelsLikeC ?? 'N/A'} °C`],
      ['Weather', 'Humidity (%)', weather.humidityPct !== null ? String(weather.humidityPct) : '', `Wind ${weather.windSpeedKmh ?? 'N/A'} km/h`],
    );
  }

  if (airQuality) {
    rows.push(
      ['Air Quality', 'US AQI', airQuality.usAqi !== null ? String(airQuality.usAqi) : '', `EU AQI: ${airQuality.euAqi ?? 'N/A'}`],
      ['Air Quality', 'PM2.5 (µg/m³)', airQuality.pollutants.pm25 !== null ? String(airQuality.pollutants.pm25) : '', airQuality.provider],
      ['Air Quality', 'PM10 (µg/m³)', airQuality.pollutants.pm10 !== null ? String(airQuality.pollutants.pm10) : '', ''],
      ['Air Quality', 'CO (µg/m³)', airQuality.pollutants.co !== null ? String(airQuality.pollutants.co) : '', ''],
      ['Air Quality', 'NO2 (µg/m³)', airQuality.pollutants.no2 !== null ? String(airQuality.pollutants.no2) : '', ''],
      ['Air Quality', 'O3 (µg/m³)', airQuality.pollutants.o3 !== null ? String(airQuality.pollutants.o3) : '', ''],
    );
  }

  for (const stop of transit?.stops ?? []) {
    const firstDep = stop.departures[0];
    rows.push([
      'Transit Stop',
      stop.name,
      `${String(stop.distanceMeters)} m`,
      firstDep
        ? `${firstDep.routeShortName} (${firstDep.headsign}) • ${firstDep.etaMinutes >= 0 ? `${String(firstDep.etaMinutes)} min` : firstDep.scheduledTime}`
        : stop.modes.join(', '),
    ]);
  }

  const csvContent = rows.map((r) => r.map(csvCell).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = location.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `${safeName}-airpulse-report.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}