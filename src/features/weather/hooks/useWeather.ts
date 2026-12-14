import { useCallback, useEffect, useReducer } from 'react';
import { AppState } from 'react-native';

import type { Coords } from '@/features/location';

import { WeatherError } from '../model/weatherError';
import { fetchWeather } from '../service/weatherService';
import { weatherReducer } from '../state/weatherReducer';
import { initialWeatherState, type WeatherState } from '../state/weatherState';

const REFRESH_AFTER_MS = 15 * 60 * 1000;

export type UseWeatherResult = {
  state: WeatherState;
  refresh: () => Promise<void>;
};

export function useWeather({ latitude, longitude }: Coords): UseWeatherResult {
  const [state, dispatch] = useReducer(weatherReducer, initialWeatherState);

  const refresh = useCallback(async () => {
    dispatch({ type: 'fetchStarted' });
    try {
      const weather = await fetchWeather({ latitude, longitude });
      dispatch({ type: 'fetchSucceeded', weather, fetchedAt: Date.now() });
    } catch (error) {
      const errorKind = error instanceof WeatherError ? error.kind : 'network';
      dispatch({ type: 'fetchFailed', errorKind });
    }
  }, [latitude, longitude]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Reload when the app comes back to the foreground with data older than 15 minutes.
  const fetchedAt = state.status === 'ready' ? state.fetchedAt : null;
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (appState) => {
      const isStale = fetchedAt !== null && Date.now() - fetchedAt > REFRESH_AFTER_MS;
      if (appState === 'active' && isStale) void refresh();
    });
    return () => subscription.remove();
  }, [fetchedAt, refresh]);

  return { state, refresh };
}
