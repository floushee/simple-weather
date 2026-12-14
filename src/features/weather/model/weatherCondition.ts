import type { WeatherCondition } from './weather';

/** Groups the WMO weather codes used by Open-Meteo into the conditions the app can show. */
export function weatherCondition(code: number): WeatherCondition {
  if (code <= 1) return 'clear'; // 0 clear, 1 mainly clear
  if (code === 2) return 'partlyCloudy';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'thunderstorm';
  return 'cloudy';
}
