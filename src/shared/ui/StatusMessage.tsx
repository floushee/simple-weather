import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { fontSize, fontWeight, lineHeight } from '../theme/typography';

export type StatusMessageProps = {
  title: string;
  message?: string;
  isLoading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

/** Centered message for loading, error and permission states. */
export function StatusMessage({
  title,
  message,
  isLoading = false,
  actionLabel,
  onAction,
}: StatusMessageProps) {
  return (
    <View style={styles.container}>
      {isLoading && <ActivityIndicator color={colors.accent} size="large" />}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Pressable style={styles.button} onPress={onAction} accessibilityRole="button">
          <Text style={styles.buttonLabel}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xxl,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.title,
    fontWeight: fontWeight.semibold,
    textAlign: 'center',
  },
  message: {
    color: colors.textMuted,
    fontSize: fontSize.body,
    textAlign: 'center',
    lineHeight: lineHeight.body,
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.xl,
    minHeight: spacing.xxxl,
    justifyContent: 'center',
  },
  buttonLabel: {
    color: colors.onAccent,
    fontSize: fontSize.body,
    fontWeight: fontWeight.semibold,
  },
});
