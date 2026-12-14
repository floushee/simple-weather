import { uvLevel } from './uvLevel';

describe('uvLevel', () => {
  it.each([
    [0, 'low'],
    [2.4, 'low'],
    [2.6, 'moderate'],
    [5, 'moderate'],
    [6, 'high'],
    [8, 'veryHigh'],
    [11, 'extreme'],
  ])('rates UV index %d as %s', (uvIndex, level) => {
    expect(uvLevel(uvIndex)).toBe(level);
  });
});
