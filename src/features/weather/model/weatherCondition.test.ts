import { weatherCondition } from './weatherCondition';

describe('weatherCondition', () => {
  it.each([
    [0, 'clear'],
    [1, 'clear'],
    [2, 'partlyCloudy'],
    [3, 'cloudy'],
    [45, 'fog'],
    [53, 'drizzle'],
    [61, 'rain'],
    [81, 'rain'],
    [73, 'snow'],
    [86, 'snow'],
    [95, 'thunderstorm'],
  ])('maps WMO code %i to %s', (code, condition) => {
    expect(weatherCondition(code)).toBe(condition);
  });

  it('treats unknown codes as cloudy', () => {
    expect(weatherCondition(42)).toBe('cloudy');
  });
});
