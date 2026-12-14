import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared';

export type TemperatureRangeBarProps = {
  minC: number;
  maxC: number;
  /** Lowest and highest temperature of the whole week, so all bars share one scale. */
  scaleMinC: number;
  scaleMaxC: number;
};

export function TemperatureRangeBar({
  minC,
  maxC,
  scaleMinC,
  scaleMaxC,
}: TemperatureRangeBarProps) {
  const span = Math.max(1, scaleMaxC - scaleMinC);
  const left = ((minC - scaleMinC) / span) * 100;
  const width = ((maxC - minC) / span) * 100;

  return (
    <View style={styles.track}>
      <View style={[styles.fill, { left: `${left}%`, width: `${width}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  fill: {
    position: 'absolute',
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
});
