import type { Place } from '@/features/location';
import { t } from '@/i18n';
import { StatusMessage } from '@/shared';

import { useWeather } from '../hooks/useWeather';
import type { WeatherErrorKind } from '../model/weatherError';
import { WeatherContent } from './WeatherContent';

export type WeatherScreenProps = {
  place: Place;
};

export function WeatherScreen({ place }: WeatherScreenProps) {
  const { state, refresh } = useWeather(place.coords);

  switch (state.status) {
    case 'loading':
      return <StatusMessage isLoading title={t('weather.loading')} />;
    case 'error':
      return (
        <StatusMessage
          title={t('weather.errorTitle')}
          message={errorMessage(state.errorKind)}
          actionLabel={t('weather.retry')}
          onAction={refresh}
        />
      );
    case 'ready':
      return (
        <WeatherContent
          placeName={place.name}
          weather={state.weather}
          fetchedAt={state.fetchedAt}
          isRefreshing={state.isRefreshing}
          onRefresh={refresh}
        />
      );
  }
}

function errorMessage(kind: WeatherErrorKind): string {
  return kind === 'network' ? t('weather.errorNetwork') : t('weather.errorServer');
}
