import type { OpenMeteoResponse } from '../service/openMeteoTypes';
import type { DayWeather, HourWeather, Weather } from './weather';
import { weatherCondition } from './weatherCondition';

const HOURS_SHOWN = 12;

/** Turns the raw Open-Meteo response into the app's weather model. */
export function mapWeather({ current, hourly, daily }: OpenMeteoResponse): Weather {
  return {
    current: {
      time: current.time,
      temperatureC: current.temperature_2m,
      condition: weatherCondition(current.weather_code),
      isDay: current.is_day === 1,
    },
    nextHours: mapNextHours(hourly, current.time),
    days: daily.time.map((date, i) => mapDay(daily, date, i)),
  };
}

function mapNextHours(hourly: OpenMeteoResponse['hourly'], currentTime: string): HourWeather[] {
  // "2026-12-14T19:45" belongs to the hour "2026-12-14T19:00".
  const currentHour = `${currentTime.slice(0, 13)}:00`;
  const start = Math.max(0, hourly.time.indexOf(currentHour));

  return hourly.time.slice(start, start + HOURS_SHOWN).map((time, offset) => {
    const i = start + offset;
    return {
      time,
      temperatureC: valueAt(hourly.temperature_2m, i),
      condition: weatherCondition(valueAt(hourly.weather_code, i)),
      isDay: valueAt(hourly.is_day, i) === 1,
      rainMm: valueAt(hourly.precipitation, i),
      rainChancePercent: valueAt(hourly.precipitation_probability, i),
      sunshineSeconds: valueAt(hourly.sunshine_duration, i),
      uvIndex: valueAt(hourly.uv_index, i),
    };
  });
}

function mapDay(daily: OpenMeteoResponse['daily'], date: string, i: number): DayWeather {
  return {
    date,
    minC: valueAt(daily.temperature_2m_min, i),
    maxC: valueAt(daily.temperature_2m_max, i),
    condition: weatherCondition(valueAt(daily.weather_code, i)),
    rainMm: valueAt(daily.precipitation_sum, i),
    rainChancePercent: valueAt(daily.precipitation_probability_max, i),
    sunshineSeconds: valueAt(daily.sunshine_duration, i),
    daylightSeconds: secondsBetween(daily.sunrise[i], daily.sunset[i]),
    uvIndexMax: valueAt(daily.uv_index_max, i),
  };
}

// Missing values count as 0: no data means nothing to show.
function valueAt(series: (number | null)[], index: number): number {
  return series[index] ?? 0;
}

/** Seconds between two local times of the same day, e.g. "…T07:36" and "…T16:09". */
function secondsBetween(start: string | undefined, end: string | undefined): number {
  if (!start || !end) return 0;
  return Math.max(0, minutesOfDay(end) - minutesOfDay(start)) * 60;
}

function minutesOfDay(localDateTime: string): number {
  const [hours = 0, minutes = 0] = localDateTime.slice(11, 16).split(':').map(Number);
  return hours * 60 + minutes;
}
