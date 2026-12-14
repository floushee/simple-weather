import { RefreshControl, ScrollView, StyleSheet } from 'react-native';

import { colors, spacing } from '@/shared';

import type { Weather } from '../model/weather';
import { AttributionFooter } from './AttributionFooter';
import { CurrentHeader } from './CurrentHeader';
import { DailyList } from './DailyList';
import { HourlyStrip } from './HourlyStrip';
import { TodayTiles } from './TodayTiles';

export type WeatherContentProps = {
  placeName: string | null;
  weather: Weather;
  fetchedAt: number;
  isRefreshing: boolean;
  onRefresh: () => void;
};

export function WeatherContent({
  placeName,
  weather,
  fetchedAt,
  isRefreshing,
  onRefresh,
}: WeatherContentProps) {
  const [today] = weather.days;
  if (!today) return null;

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} colors={[colors.accent]} />
      }
    >
      <CurrentHeader
        placeName={placeName}
        current={weather.current}
        today={today}
        fetchedAt={fetchedAt}
      />
      <TodayTiles today={today} />
      <HourlyStrip hours={weather.nextHours} />
      <DailyList days={weather.days} />
      <AttributionFooter />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
