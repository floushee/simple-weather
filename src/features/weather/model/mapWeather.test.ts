import graz from './__fixtures__/openMeteoGraz.json';
import { mapWeather } from './mapWeather';

// The fixture is a real response for Graz, recorded on 2026-12-14 at 20:30 local time.
describe('mapWeather', () => {
  it('maps the current weather', () => {
    const { current } = mapWeather(graz);

    expect(current).toEqual({
      time: '2026-12-14T20:30',
      temperatureC: 3.1,
      condition: 'cloudy',
      isDay: false,
    });
  });

  it('returns the next 12 hours, starting with the current hour', () => {
    const { nextHours } = mapWeather(graz);

    expect(nextHours).toHaveLength(12);
    expect(nextHours[0]?.time).toBe('2026-12-14T20:00');
    expect(nextHours[11]?.time).toBe('2026-12-15T07:00');
  });

  it('maps all 7 days, including the daylight duration', () => {
    const { days } = mapWeather(graz);

    expect(days).toHaveLength(7);
    expect(days[0]).toEqual({
      date: '2026-12-14',
      minC: -1.8,
      maxC: 7.6,
      condition: 'fog',
      rainMm: 0,
      rainChancePercent: 48,
      sunshineSeconds: 1676.02,
      daylightSeconds: (16 * 60 + 9 - (7 * 60 + 36)) * 60,
      uvIndexMax: 1.2,
    });
  });

  it('treats missing values as 0', () => {
    const withGap = {
      ...graz,
      hourly: { ...graz.hourly, precipitation_probability: graz.hourly.time.map(() => null) },
    };

    const { nextHours } = mapWeather(withGap);

    expect(nextHours[0]?.rainChancePercent).toBe(0);
  });
});
