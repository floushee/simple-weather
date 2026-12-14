import { t } from './translate';

describe('t', () => {
  it('returns the German text for a key', () => {
    expect(t('weather.hourlyTitle')).toBe('Nächste Stunden');
  });

  it('fills placeholders from params', () => {
    expect(t('weather.maxMin', { max: '8°', min: '-2°' })).toBe('Max 8° · Min -2°');
  });

  it('keeps a placeholder when its param is missing', () => {
    expect(t('weather.updatedAt')).toBe('Aktualisiert {time}');
  });
});
