import { LocationScreen, type LocationState, useLocation } from '@/features/location';
import { WeatherScreen } from '@/features/weather';
import { t } from '@/i18n';
import { Screen, StatusMessage } from '@/shared';

/** Weather needs a location: show the weather once it is known, otherwise explain why not. */
export function App() {
  const { state, retry } = useLocation();
  return <Screen>{content(state, retry)}</Screen>;
}

function content(state: LocationState, retry: () => void) {
  switch (state.status) {
    case 'checking':
      return <StatusMessage isLoading title={t('location.checking')} />;
    case 'ready':
      return <WeatherScreen place={state.place} />;
    default:
      return <LocationScreen problem={state} onRetry={retry} />;
  }
}
