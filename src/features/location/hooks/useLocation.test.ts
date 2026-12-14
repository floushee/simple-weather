import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PermissionStatus } from 'expo';
import * as Location from 'expo-location';
import { Linking } from 'react-native';

import { useLocation } from './useLocation';

jest.mock('expo-location', () => ({
  Accuracy: { Low: 2 },
  requestForegroundPermissionsAsync: jest.fn(),
  getForegroundPermissionsAsync: jest.fn(),
  hasServicesEnabledAsync: jest.fn(),
  getLastKnownPositionAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
  reverseGeocodeAsync: jest.fn(),
}));

const location = jest.mocked(Location);

const position: Location.LocationObject = {
  coords: {
    latitude: 47.070_714,
    longitude: 15.439_504,
    altitude: null,
    accuracy: 3000,
    altitudeAccuracy: null,
    heading: null,
    speed: null,
  },
  timestamp: 0,
};

const grazAddress: Location.LocationGeocodedAddress = {
  city: 'Graz',
  district: null,
  streetNumber: null,
  street: null,
  region: 'Steiermark',
  subregion: null,
  country: 'Österreich',
  postalCode: null,
  name: null,
  isoCountryCode: 'AT',
  timezone: null,
  formattedAddress: null,
};

function givenPermission(granted: boolean, canAskAgain = true) {
  location.requestForegroundPermissionsAsync.mockResolvedValue({
    granted,
    canAskAgain,
    status: granted ? PermissionStatus.GRANTED : PermissionStatus.DENIED,
    expires: 'never',
  });
}

describe('useLocation', () => {
  beforeEach(() => {
    givenPermission(true);
    location.hasServicesEnabledAsync.mockResolvedValue(true);
    location.getLastKnownPositionAsync.mockResolvedValue(null);
    location.getCurrentPositionAsync.mockResolvedValue(position);
    location.reverseGeocodeAsync.mockResolvedValue([grazAddress]);
  });

  it('becomes ready with a coarsened place', async () => {
    const { result } = await renderHook(() => useLocation());

    await waitFor(() => expect(result.current.state.status).toBe('ready'));
    expect(result.current.state).toEqual({
      status: 'ready',
      place: { coords: { latitude: 47.07, longitude: 15.44 }, name: 'Graz' },
    });
  });

  it('reports a denied permission', async () => {
    givenPermission(false);

    const { result } = await renderHook(() => useLocation());

    await waitFor(() =>
      expect(result.current.state).toEqual({ status: 'denied', canAskAgain: true }),
    );
  });

  it('reports disabled location services', async () => {
    location.hasServicesEnabledAsync.mockResolvedValue(false);

    const { result } = await renderHook(() => useLocation());

    await waitFor(() => expect(result.current.state).toEqual({ status: 'servicesOff' }));
  });

  it('reports when no position can be found', async () => {
    location.getCurrentPositionAsync.mockRejectedValue(new Error('timeout'));

    const { result } = await renderHook(() => useLocation());

    await waitFor(() => expect(result.current.state).toEqual({ status: 'unavailable' }));
  });

  it('still becomes ready when the place name cannot be resolved', async () => {
    location.reverseGeocodeAsync.mockRejectedValue(new Error('no geocoder'));

    const { result } = await renderHook(() => useLocation());

    await waitFor(() => expect(result.current.state.status).toBe('ready'));
    expect(result.current.state).toMatchObject({ place: { name: null } });
  });

  it('opens the system settings when Android will not ask again', async () => {
    givenPermission(false, false);
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    const { result } = await renderHook(() => useLocation());
    await waitFor(() => expect(result.current.state.status).toBe('denied'));

    await act(() => result.current.retry());

    expect(openSettings).toHaveBeenCalled();
  });
});
