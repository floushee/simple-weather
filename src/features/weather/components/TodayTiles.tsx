import { StyleSheet, View } from 'react-native';

import { formatHours, formatPercent, formatRain, formatUvIndex, t } from '@/i18n';
import { colors, spacing } from '@/shared';

import { type UvLevel, uvLevel } from '../model/uvLevel';
import type { DayWeather } from '../model/weather';
import { SummaryTile } from './SummaryTile';

const UV_COLORS: Record<UvLevel, string> = {
  low: colors.uvLow,
  moderate: colors.uvModerate,
  high: colors.uvHigh,
  veryHigh: colors.uvVeryHigh,
  extreme: colors.uvExtreme,
};

export type TodayTilesProps = {
  today: DayWeather;
};

/** Today's totals: rain, sunshine and the highest UV index. */
export function TodayTiles({ today }: TodayTilesProps) {
  const level = uvLevel(today.uvIndexMax);

  return (
    <View style={styles.row}>
      <SummaryTile
        label={t('weather.tiles.rain')}
        value={formatRain(today.rainMm)}
        detail={t('weather.tiles.rainChance', { chance: formatPercent(today.rainChancePercent) })}
        detailColor={colors.accentText}
      />
      <SummaryTile
        label={t('weather.tiles.sun')}
        value={formatHours(today.sunshineSeconds)}
        detail={t('weather.tiles.sunOfDaylight', { hours: formatHours(today.daylightSeconds) })}
        detailColor={colors.sunText}
      />
      <SummaryTile
        label={t('weather.tiles.uvMax')}
        value={formatUvIndex(today.uvIndexMax)}
        detail={t(`weather.uvLevels.${level}`)}
        detailColor={UV_COLORS[level]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm },
});
