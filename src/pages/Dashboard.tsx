import { AirQualityPanel } from '../components/AirQualityPanel';
import { AirQualityTrend } from '../components/AirQualityTrend';
import { CityCompare } from '../components/CityCompare';
import { CommuteAdvisory } from '../components/CommuteAdvisory';
import { ExposureCalculator } from '../components/ExposureCalculator';
import { FavoritesPanel } from '../components/FavoritesPanel';
import { HealthGroupAdvisories } from '../components/HealthGroupAdvisories';
import { LocationPicker } from '../components/LocationPicker';
import { MapView } from '../components/MapView';
import { SeasonalContext } from '../components/SeasonalContext';
import { TransitPanel } from '../components/TransitPanel';
import { WeatherPanel } from '../components/WeatherPanel';

export function Dashboard() {
  return (
    <div className="space-y-5">
      <LocationPicker />
      <CommuteAdvisory />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <WeatherPanel />
          <AirQualityPanel />
          <AirQualityTrend />
          <MapView />
          <TransitPanel />
        </div>

        <div className="space-y-5 lg:col-span-1">
          <HealthGroupAdvisories />
          <SeasonalContext />
          <ExposureCalculator />
          <FavoritesPanel />
          <CityCompare />
        </div>
      </div>
    </div>
  );
}