import type { WeatherAction, WeatherState } from './weatherState';

export function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
  switch (action.type) {
    case 'fetchStarted':
      // Keep showing the old data while refreshing.
      return state.status === 'ready' ? { ...state, isRefreshing: true } : { status: 'loading' };
    case 'fetchSucceeded':
      return {
        status: 'ready',
        weather: action.weather,
        fetchedAt: action.fetchedAt,
        isRefreshing: false,
      };
    case 'fetchFailed':
      // Slightly old data is more useful than an error; "Aktualisiert …" shows its age.
      return state.status === 'ready'
        ? { ...state, isRefreshing: false }
        : { status: 'error', errorKind: action.errorKind };
  }
}
