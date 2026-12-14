import { StyleSheet, Text, View } from 'react-native';

import {
  formatHours,
  formatPercent,
  formatRain,
  formatTemperature,
  formatUvIndex,
  formatWeekday,
  t,
} from '@/i18n';
import { colors, fontSize, fontWeight, spacing } from '@/shared';

import type { DayWeather } from '../model/weather';
import { WeatherIcon } from './icons/WeatherIcon';
import { TemperatureRangeBar } from './TemperatureRangeBar';

const ICON_SIZE = 24;

export type DayRowProps = {
  day: DayWeather;
  isToday: boolean;
  scaleMinC: number;
  scaleMaxC: number;
};

export function DayRow({ day, isToday, scaleMinC, scaleMaxC }: DayRowProps) {
  const dayName = isToday ? t('weather.today') : formatWeekday(day.date);

  return (
    <View style={styles.row} accessible accessibilityLabel={describeDay(day, dayName)}>
      <View style={styles.main}>
        <Text style={styles.day}>{dayName}</Text>
        <WeatherIcon condition={day.condition} isDay size={ICON_SIZE} />
        <Text style={[styles.temperature, styles.min]}>{formatTemperature(day.minC)}</Text>
        <TemperatureRangeBar
          minC={day.minC}
          maxC={day.maxC}
          scaleMinC={scaleMinC}
          scaleMaxC={scaleMaxC}
        />
        <Text style={[styles.temperature, styles.max]}>{formatTemperature(day.maxC)}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.detail}>
          <Text style={styles.rain}>{formatRain(day.rainMm)}</Text>
          {` · ${formatPercent(day.rainChancePercent)}`}
        </Text>
        <Text style={[styles.detail, styles.sun]}>
          {t('weather.day.sunshine', { hours: formatHours(day.sunshineSeconds) })}
        </Text>
        <Text style={styles.detail}>
          {t('weather.day.uv', { uv: formatUvIndex(day.uvIndexMax) })}
        </Text>
      </View>
    </View>
  );
}

function describeDay(day: DayWeather, dayName: string): string {
  return t('weather.a11y.day', {
    day: dayName,
    min: formatTemperature(day.minC),
    max: formatTemperature(day.maxC),
    condition: t(`weather.conditions.${day.condition}`),
    chance: formatPercent(day.rainChancePercent),
    rain: formatRain(day.rainMm),
    sun: formatHours(day.sunshineSeconds),
    uv: formatUvIndex(day.uvIndexMax),
  });
}

const DAY_NAME_WIDTH = 48;
const TEMPERATURE_WIDTH = 32;

const styles = StyleSheet.create({
  row: { gap: spacing.xs, paddingVertical: spacing.md },
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  day: {
    width: DAY_NAME_WIDTH,
    fontSize: fontSize.body,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  temperature: { width: TEMPERATURE_WIDTH, fontSize: fontSize.body },
  min: { textAlign: 'right', color: colors.textMuted },
  max: { fontWeight: fontWeight.semibold, color: colors.text },
  details: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingLeft: DAY_NAME_WIDTH + spacing.sm,
  },
  detail: { fontSize: fontSize.small, color: colors.textMuted },
  rain: { color: colors.accentText },
  sun: { color: colors.sunText },
});
