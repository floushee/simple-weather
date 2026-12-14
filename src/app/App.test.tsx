import { render, screen } from '@testing-library/react-native';
import { PermissionStatus } from 'expo';
import * as Location from 'expo-location';

import graz from '@/features/weather/model/__fixtures__/openMeteoGraz.json';

import { jsonResponse, mockFetch } from '@/testing/fetchMock';

import { App } from './App';

jest.mock('expo-location', () => ({
  Accuracy: { Low: 2 },
  requestForegroundPermissionsAsync: jest.fn(),
  hasServicesEnabledAsync: jest.fn(),
  getLastKnownPositionAsync: jest.fn(),
  reverseGeocodeAsync: jest.fn(),
}));

const location = jest.mocked(Location);

function givenPermission(granted: boolean) {
  location.requestForegroundPermissionsAsync.mockResolvedValue({
    granted,
    canAskAgain: true,
    status: granted ? PermissionStatus.GRANTED : PermissionStatus.DENIED,
    expires: 'never',
  });
}

describe('App', () => {
  beforeEach(() => {
    location.hasServicesEnabledAsync.mockResolvedValue(true);
    location.getLastKnownPositionAsync.mockResolvedValue({
      coords: {
        latitude: 47.07,
        longitude: 15.44,
        altitude: null,
        accuracy: 3000,
        altitudeAccuracy: null,
        heading: null,
        speed: null,
      },
      timestamp: 0,
    });
    location.reverseGeocodeAsync.mockResolvedValue([]);
    mockFetch().mockResolvedValue(jsonResponse(graz));
  });

  it('shows the weather once the location is allowed', async () => {
    givenPermission(true);

    await render(<App />);

    expect(await screen.findByText('Nächste Stunden')).toBeOnTheScreen();
  });

  it('shows only the location requirement when the permission is denied', async () => {
    givenPermission(false);

    await render(<App />);

    expect(await screen.findByText('Standort benötigt')).toBeOnTheScreen();
    expect(screen.queryByText('Nächste Stunden')).not.toBeOnTheScreen();
  });
});
