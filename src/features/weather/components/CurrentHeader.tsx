import { StyleSheet, Text, View } from 'react-native';

import { formatClockTime, formatTemperature, t } from '@/i18n';
import { colors, fontSize, fontWeight, spacing } from '@/shared';

import type { CurrentWeather, DayWeather } from '../model/weather';
import { LocationPinIcon } from './icons/LocationPinIcon';
import { WeatherIcon } from './icons/WeatherIcon';

const CONDITION_ICON_SIZE = 64;
const PIN_ICON_SIZE = 16;
const HERO_LETTER_SPACING = -3;

export type CurrentHeaderProps = {
  placeName: string | null;
  current: CurrentWeather;
  today: DayWeather;
  fetchedAt: number;
};

export function CurrentHeader({ placeName, current, today, fetchedAt }: CurrentHeaderProps) {
  const temperature = formatTemperature(current.temperatureC);
  const condition = t(`weather.conditions.${current.condition}`);

  return (
    <View style={styles.header}>
      <View style={styles.placeRow}>
        <LocationPinIcon size={PIN_ICON_SIZE} />
        <Text style={styles.place} accessibilityRole="header">
          {placeName ?? t('location.currentPlace')}
        </Text>
        <Text style={styles.updated}>
          {t('weather.updatedAt', { time: formatClockTime(fetchedAt) })}
        </Text>
      </View>
      <View
        style={styles.temperatureRow}
        accessible
        accessibilityLabel={`${temperature}, ${condition}`}
      >
        <Text style={styles.temperature}>{temperature}</Text>
        <WeatherIcon
          condition={current.condition}
          isDay={current.isDay}
          size={CONDITION_ICON_SIZE}
        />
      </View>
      <Text style={styles.condition}>{condition}</Text>
      <Text style={styles.range}>
        {t('weather.maxMin', {
          max: formatTemperature(today.maxC),
          min: formatTemperature(today.minC),
        })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs, paddingHorizontal: spacing.xs, paddingTop: spacing.sm },
  placeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  place: { fontSize: fontSize.body, fontWeight: fontWeight.semibold, color: colors.text },
  updated: { marginLeft: 'auto', fontSize: fontSize.small, color: colors.textMuted },
  temperatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
  temperature: {
    fontSize: fontSize.hero,
    fontWeight: fontWeight.light,
    color: colors.text,
    letterSpacing: HERO_LETTER_SPACING,
  },
  condition: { fontSize: fontSize.title, fontWeight: fontWeight.medium, color: colors.text },
  range: { fontSize: fontSize.body, color: colors.textMuted },
});
