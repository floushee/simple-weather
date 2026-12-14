import type { ExpoConfig } from 'expo/config';

// The release workflow sets APP_VERSION from the git tag (v1.2.3 → 1.2.3).
const version = process.env.APP_VERSION ?? '0.0.1';

/** Android needs a growing integer per release: 1.2.3 → 10203. */
function toVersionCode(semver: string): number {
  const [major = 0, minor = 0, patch = 0] = semver.split('.').map(Number);
  return Math.max(1, major * 10_000 + minor * 100 + patch);
}

const config: ExpoConfig = {
  name: 'simple-weather',
  slug: 'simple-weather',
  version,
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  android: {
    package: 'floushee.simpleweather',
    versionCode: toVersionCode(version),
    adaptiveIcon: {
      foregroundImage: './assets/android-icon-foreground.png',
      monochromeImage: './assets/android-icon-monochrome.png',
      backgroundColor: '#2563EB',
    },
    // Approximate location is enough for weather and keeps the user's position private.
    permissions: ['ACCESS_COARSE_LOCATION'],
    // Remove everything else Expo or its plugins would add by default; the app needs none of it.
    blockedPermissions: [
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.ACCESS_BACKGROUND_LOCATION',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.VIBRATE',
    ],
    // The app stores nothing, so there is nothing to back up.
    allowBackup: false,
  },
  plugins: ['expo-location'],
};

export default config;
