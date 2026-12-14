import { StyleSheet, View } from 'react-native';

import { t } from '@/i18n';
import { Card, colors } from '@/shared';

import type { DayWeather } from '../model/weather';
import { DayRow } from './DayRow';

export type DailyListProps = {
  days: DayWeather[];
};

/** "7 Tage": one row per day; all temperature bars share the week's range. */
export function DailyList({ days }: DailyListProps) {
  const scaleMinC = Math.min(...days.map((day) => day.minC));
  const scaleMaxC = Math.max(...days.map((day) => day.maxC));

  return (
    <Card title={t('weather.dailyTitle')}>
      <View>
        {days.map((day, index) => (
          <View key={day.date} style={index > 0 && styles.separator}>
            <DayRow day={day} isToday={index === 0} scaleMinC={scaleMinC} scaleMaxC={scaleMaxC} />
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  separator: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
});
