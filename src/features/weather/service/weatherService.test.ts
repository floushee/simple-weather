import { jsonResponse, mockFetch } from '@/testing/fetchMock';
import graz from '../model/__fixtures__/openMeteoGraz.json';
import { WeatherError } from '../model/weatherError';
import { buildWeatherUrl, fetchWeather } from './weatherService';

const coords = { latitude: 47.07, longitude: 15.44 };
let fetchMock: jest.SpiedFunction<typeof fetch>;

describe('weatherService', () => {
  beforeEach(() => {
    fetchMock = mockFetch();
  });

  it('requests the forecast for the given coordinates in local time', () => {
    const url = buildWeatherUrl(coords);

    expect(url).toMatch(/^https:\/\/api\.open-meteo\.com\/v1\/forecast\?/);
    expect(url).toContain('latitude=47.07&longitude=15.44');
    expect(url).toContain('timezone=auto');
    expect(url).toContain('forecast_days=7');
    expect(url).toContain('precipitation_probability');
  });

  it('returns the mapped weather', async () => {
    fetchMock.mockResolvedValue(jsonResponse(graz));

    const weather = await fetchWeather(coords);

    expect(weather.current.temperatureC).toBe(3.1);
    expect(weather.days).toHaveLength(7);
  });

  it('fails with "http" when the server answers with an error', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ error: true }, 500));

    await expect(fetchWeather(coords)).rejects.toEqual(new WeatherError('http'));
  });

  it('fails with "network" when the request does not go through', async () => {
    fetchMock.mockRejectedValue(new TypeError('Network request failed'));

    await expect(fetchWeather(coords)).rejects.toMatchObject({ kind: 'network' });
  });

  it('fails with "invalidResponse" for an unexpected body', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ reason: 'something else' }));

    await expect(fetchWeather(coords)).rejects.toMatchObject({ kind: 'invalidResponse' });
  });
});
