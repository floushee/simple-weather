import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared';

export type SunshineBarProps = {
  /** Share of sunshine from 0 to 1. */
  fraction: number;
  width: number;
};

export function SunshineBar({ fraction, width }: SunshineBarProps) {
  const fillWidth = Math.min(1, Math.max(0, fraction)) * width;
  return (
    <View style={[styles.track, { width }]}>
      <View style={[styles.fill, { width: fillWidth }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.sunTrack,
    overflow: 'hidden',
  },
  fill: {
    height: 6,
    backgroundColor: colors.sunBar,
  },
});
