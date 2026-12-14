import { StyleSheet, Text, View } from 'react-native';

import {
  formatHour,
  formatPercent,
  formatRain,
  formatRainValue,
  formatTemperature,
  formatUvIndex,
  t,
} from '@/i18n';
import { colors, fontSize, fontWeight, radius } from '@/shared';

import type { HourWeather } from '../model/weather';
import {
  HOUR_COLUMN_WIDTH,
  HOURLY_PADDING_VERTICAL,
  HOURLY_ROW_GAP,
  HOURLY_ROW_HEIGHT,
  SUN_BAR_WIDTH,
} from './hourlyLayout';
import { WeatherIcon } from './icons/WeatherIcon';
import { SunshineBar } from './SunshineBar';

const SECONDS_PER_HOUR = 3600;

export type HourColumnProps = {
  hour: HourWeather;
  isNow: boolean;
};

export function HourColumn({ hour, isNow }: HourColumnProps) {
  const time = isNow ? t('weather.now') : formatHour(hour.time);

  return (
    <View
      style={[styles.column, isNow && styles.nowColumn]}
      accessible
      accessibilityLabel={describeHour(hour, time)}
    >
      <Text style={[styles.time, isNow && styles.nowTime]}>{time}</Text>
      <View style={styles.icon}>
        <WeatherIcon condition={hour.condition} isDay={hour.isDay} size={HOURLY_ROW_HEIGHT.icon} />
      </View>
      <Text style={styles.temperature}>{formatTemperature(hour.temperatureC)}</Text>
      <Text style={[styles.value, styles.chance]}>{formatPercent(hour.rainChancePercent)}</Text>
      <Text style={styles.value}>{formatRainValue(hour.rainMm)}</Text>
      <Text style={styles.value}>{formatUvIndex(hour.uvIndex)}</Text>
      <View style={styles.sun}>
        <SunshineBar fraction={hour.sunshineSeconds / SECONDS_PER_HOUR} width={SUN_BAR_WIDTH} />
      </View>
    </View>
  );
}

function describeHour(hour: HourWeather, time: string): string {
  return t('weather.a11y.hour', {
    time,
    temperature: formatTemperature(hour.temperatureC),
    condition: t(`weather.conditions.${hour.condition}`),
    chance: formatPercent(hour.rainChancePercent),
    rain: formatRain(hour.rainMm),
    uv: formatUvIndex(hour.uvIndex),
    sun: t('weather.a11y.sunMinutes', { minutes: Math.round(hour.sunshineSeconds / 60) }),
  });
}

const styles = StyleSheet.create({
  column: {
    width: HOUR_COLUMN_WIDTH,
    alignItems: 'center',
    gap: HOURLY_ROW_GAP,
    paddingVertical: HOURLY_PADDING_VERTICAL,
    borderRadius: radius.sm,
  },
  nowColumn: { backgroundColor: colors.accentSoft },
  time: {
    height: HOURLY_ROW_HEIGHT.time,
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  nowTime: { fontWeight: fontWeight.bold },
  icon: { height: HOURLY_ROW_HEIGHT.icon },
  temperature: {
    height: HOURLY_ROW_HEIGHT.temperature,
    fontSize: fontSize.large,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  value: {
    height: HOURLY_ROW_HEIGHT.value,
    fontSize: fontSize.small,
    color: colors.textSecondary,
  },
  chance: { color: colors.accentText },
  sun: { height: HOURLY_ROW_HEIGHT.value, justifyContent: 'center' },
});
