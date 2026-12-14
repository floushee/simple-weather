export type WeatherCondition =
  'clear' | 'partlyCloudy' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm';

// Times are local to the place, as given by the API, e.g. "2026-12-14T19:00".
export type CurrentWeather = {
  time: string;
  temperatureC: number;
  condition: WeatherCondition;
  isDay: boolean;
};

export type HourWeather = {
  time: string;
  temperatureC: number;
  condition: WeatherCondition;
  isDay: boolean;
  rainMm: number;
  rainChancePercent: number;
  /** Seconds of sunshine within this hour (0–3600). */
  sunshineSeconds: number;
  uvIndex: number;
};

export type DayWeather = {
  date: string;
  minC: number;
  maxC: number;
  condition: WeatherCondition;
  rainMm: number;
  rainChancePercent: number;
  sunshineSeconds: number;
  daylightSeconds: number;
  uvIndexMax: number;
};

export type Weather = {
  current: CurrentWeather;
  nextHours: HourWeather[];
  days: DayWeather[];
};
