import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, fontWeight, radius, spacing } from '@/shared';

export type SummaryTileProps = {
  label: string;
  value: string;
  detail: string;
  detailColor: string;
};

export function SummaryTile({ label, value, detail, detailColor }: SummaryTileProps) {
  return (
    <View style={styles.tile} accessible accessibilityLabel={`${label}: ${value}, ${detail}`}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={[styles.detail, { color: detailColor }]}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  label: { fontSize: fontSize.small, color: colors.textMuted },
  value: { fontSize: fontSize.value, fontWeight: fontWeight.semibold, color: colors.text },
  detail: { fontSize: fontSize.small },
});
