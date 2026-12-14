import * as Location from 'expo-location';
import { Linking } from 'react-native';

import { coarsenCoords } from '../model/coarsenCoords';
import type { Coords, Place } from '../model/location';
import { placeName } from '../model/placeName';

const LAST_KNOWN_MAX_AGE_MS = 10 * 60 * 1000;

export type PermissionResult = {
  isGranted: boolean;
  canAskAgain: boolean;
};

/** Shows the Android permission dialog if needed. */
export async function requestPermission(): Promise<PermissionResult> {
  const { granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();
  return { isGranted: granted, canAskAgain };
}

/** Reads the current permission without showing a dialog. */
export async function getPermission(): Promise<PermissionResult> {
  const { granted, canAskAgain } = await Location.getForegroundPermissionsAsync();
  return { isGranted: granted, canAskAgain };
}

export function areServicesEnabled(): Promise<boolean> {
  return Location.hasServicesEnabledAsync();
}

/** Finds the approximate place of the device. A recent cached position is used for speed. */
export async function locateDevice(): Promise<Place> {
  const position =
    (await Location.getLastKnownPositionAsync({ maxAge: LAST_KNOWN_MAX_AGE_MS })) ??
    (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }));
  const coords = coarsenCoords(position.coords);
  return { coords, name: await findPlaceName(coords) };
}

export function openAppSettings(): Promise<void> {
  return Linking.openSettings();
}

async function findPlaceName(coords: Coords): Promise<string | null> {
  try {
    const [address] = await Location.reverseGeocodeAsync(coords);
    return placeName(address);
  } catch {
    // A missing name is no reason to fail; the screen shows a generic label instead.
    return null;
  }
}
