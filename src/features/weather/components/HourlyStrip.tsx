import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { t } from '@/i18n';
import { Card, colors, fontSize } from '@/shared';

import type { HourWeather } from '../model/weather';
import { HourColumn } from './HourColumn';
import {
  HOURLY_PADDING_VERTICAL,
  HOURLY_ROW_GAP,
  HOURLY_ROW_HEIGHT,
  LABEL_COLUMN_WIDTH,
} from './hourlyLayout';

export type HourlyStripProps = {
  hours: HourWeather[];
};

/** "Nächste Stunden": a fixed label column next to hour columns that scroll sideways. */
export function HourlyStrip({ hours }: HourlyStripProps) {
  return (
    <Card title={t('weather.hourlyTitle')}>
      <View style={styles.row}>
        <View style={styles.labels} importantForAccessibility="no-hide-descendants">
          <View style={{ height: HOURLY_ROW_HEIGHT.time }} />
          <View style={{ height: HOURLY_ROW_HEIGHT.icon }} />
          <Text style={[styles.label, styles.temperatureLabel]}>
            {t('weather.rows.temperature')}
          </Text>
          <Text style={styles.label}>{t('weather.rows.rainChance')}</Text>
          <Text style={styles.label}>{t('weather.rows.rainAmount')}</Text>
          <Text style={styles.label}>{t('weather.rows.uv')}</Text>
          <Text style={styles.label}>{t('weather.rows.sun')}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {hours.map((hour, index) => (
            <HourColumn key={hour.time} hour={hour} isNow={index === 0} />
          ))}
        </ScrollView>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  labels: {
    width: LABEL_COLUMN_WIDTH,
    gap: HOURLY_ROW_GAP,
    paddingVertical: HOURLY_PADDING_VERTICAL,
  },
  label: {
    height: HOURLY_ROW_HEIGHT.value,
    fontSize: fontSize.caption,
    color: colors.textMuted,
  },
  temperatureLabel: {
    height: HOURLY_ROW_HEIGHT.temperature,
    lineHeight: HOURLY_ROW_HEIGHT.temperature,
  },
});
