import type { ReactNode } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';

export type ScreenProps = {
  children: ReactNode;
};

/** Full-screen background that keeps content below the (edge-to-edge) status bar. */
export function Screen({ children }: ScreenProps) {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: StatusBar.currentHeight ?? 0,
  },
});
