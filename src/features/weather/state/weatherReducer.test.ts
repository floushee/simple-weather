import graz from '../model/__fixtures__/openMeteoGraz.json';
import { mapWeather } from '../model/mapWeather';
import { weatherReducer } from './weatherReducer';
import { initialWeatherState, type WeatherState } from './weatherState';

const weather = mapWeather(graz);
const ready: WeatherState = { status: 'ready', weather, fetchedAt: 1000, isRefreshing: false };

describe('weatherReducer', () => {
  it('starts loading', () => {
    expect(initialWeatherState).toEqual({ status: 'loading' });
  });

  it('becomes ready when the fetch succeeds', () => {
    const state = weatherReducer(initialWeatherState, {
      type: 'fetchSucceeded',
      weather,
      fetchedAt: 1000,
    });

    expect(state).toEqual(ready);
  });

  it('shows an error when the first fetch fails', () => {
    const state = weatherReducer(initialWeatherState, { type: 'fetchFailed', errorKind: 'http' });

    expect(state).toEqual({ status: 'error', errorKind: 'http' });
  });

  it('keeps the old data visible while refreshing', () => {
    const state = weatherReducer(ready, { type: 'fetchStarted' });

    expect(state).toEqual({ ...ready, isRefreshing: true });
  });

  it('keeps the old data when a refresh fails', () => {
    const refreshing = weatherReducer(ready, { type: 'fetchStarted' });

    const state = weatherReducer(refreshing, { type: 'fetchFailed', errorKind: 'network' });

    expect(state).toEqual(ready);
  });
});
