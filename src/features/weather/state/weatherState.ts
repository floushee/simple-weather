import type { Weather } from '../model/weather';
import type { WeatherErrorKind } from '../model/weatherError';

export type WeatherState =
  | { status: 'loading' }
  | { status: 'error'; errorKind: WeatherErrorKind }
  | { status: 'ready'; weather: Weather; fetchedAt: number; isRefreshing: boolean };

export type WeatherAction =
  | { type: 'fetchStarted' }
  | { type: 'fetchSucceeded'; weather: Weather; fetchedAt: number }
  | { type: 'fetchFailed'; errorKind: WeatherErrorKind };

export const initialWeatherState: WeatherState = { status: 'loading' };
