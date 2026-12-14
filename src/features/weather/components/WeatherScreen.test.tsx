import { fireEvent, render, screen } from '@testing-library/react-native';
import { jsonResponse, mockFetch } from '@/testing/fetchMock';
import graz from '../model/__fixtures__/openMeteoGraz.json';
import { WeatherScreen } from './WeatherScreen';

const place = { coords: { latitude: 47.07, longitude: 15.44 }, name: 'Graz' };
let fetchMock: jest.SpiedFunction<typeof fetch>;

describe('WeatherScreen', () => {
  beforeEach(() => {
    fetchMock = mockFetch();
  });

  it('shows the current weather and today in German', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));

    await render(<WeatherScreen place={place} />);

    expect(await screen.findByText('Graz')).toBeOnTheScreen();
    expect(screen.getByText('Bewölkt')).toBeOnTheScreen();
    expect(screen.getByText('Max 8° · Min -2°')).toBeOnTheScreen();
    expect(screen.getByText('48 % Chance')).toBeOnTheScreen();
    expect(screen.getByText('von 8,6 h Tag')).toBeOnTheScreen();
    expect(screen.getByText('Niedrig')).toBeOnTheScreen();
  });

  it('shows the hourly and daily sections and the data credit', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));

    await render(<WeatherScreen place={place} />);

    expect(await screen.findByText('Nächste Stunden')).toBeOnTheScreen();
    expect(screen.getByText('Jetzt')).toBeOnTheScreen();
    expect(screen.getByText('7 Tage')).toBeOnTheScreen();
    expect(screen.getByText('Heute')).toBeOnTheScreen();
    expect(screen.getByText('Wetterdaten: Open-Meteo.com')).toBeOnTheScreen();
  });

  it('falls back to a generic label without a place name', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));

    await render(<WeatherScreen place={{ ...place, name: null }} />);

    expect(await screen.findByText('Aktueller Standort')).toBeOnTheScreen();
  });

  it('shows an error with a retry button when offline', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Network request failed'));
    fetchMock.mockResolvedValue(jsonResponse(graz));
    await render(<WeatherScreen place={place} />);

    await fireEvent.press(await screen.findByText('Erneut versuchen'));

    expect(await screen.findByText('Graz')).toBeOnTheScreen();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
