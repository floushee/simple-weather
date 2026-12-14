import {
  formatHour,
  formatHours,
  formatPercent,
  formatRain,
  formatRainValue,
  formatTemperature,
  formatUvIndex,
  formatWeekday,
} from './format';

describe('format', () => {
  it('rounds temperatures to whole degrees', () => {
    expect(formatTemperature(3.4)).toBe('3°');
    expect(formatTemperature(7.6)).toBe('8°');
  });

  it('never shows a negative zero', () => {
    expect(formatTemperature(-0.2)).toBe('0°');
  });

  it('shows negative temperatures with a minus sign', () => {
    expect(formatTemperature(-1.8)).toBe('-2°');
  });

  it('shows rain in litres per square metre with a decimal comma', () => {
    expect(formatRain(2.94)).toBe('2,9 l/m²');
    expect(formatRainValue(0)).toBe('0,0');
  });

  it('shows percentages the Austrian way', () => {
    expect(formatPercent(80)).toBe('80 %');
  });

  it('converts sunshine seconds to hours', () => {
    expect(formatHours(10_080)).toBe('2,8 h');
  });

  it('shows the UV index with one decimal', () => {
    expect(formatUvIndex(1.14)).toBe('1,1');
  });

  it('reads the hour straight from the local time string', () => {
    expect(formatHour('2026-12-14T19:00')).toBe('19:00');
  });

  it('turns a local date into a short German weekday', () => {
    expect(formatWeekday('2026-12-15')).toBe('Di');
    expect(formatWeekday('2026-12-20')).toBe('So');
  });
});
