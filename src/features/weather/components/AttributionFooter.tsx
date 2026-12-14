import { StyleSheet, Text } from 'react-native';

import { t } from '@/i18n';
import { colors, fontSize } from '@/shared';

/** Credit required by the Open-Meteo licence (CC BY 4.0). */
export function AttributionFooter() {
  return <Text style={styles.text}>{t('weather.attribution')}</Text>;
}

const styles = StyleSheet.create({
  text: { fontSize: fontSize.small, color: colors.textMuted, textAlign: 'center' },
});
