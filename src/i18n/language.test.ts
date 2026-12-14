import { resolveLanguage } from './language';

describe('resolveLanguage', () => {
  it('uses German for German devices', () => {
    expect(resolveLanguage('de-AT')).toBe('de');
  });

  it('falls back to German when the device language has no translation yet', () => {
    expect(resolveLanguage('en-US')).toBe('de');
    expect(resolveLanguage('')).toBe('de');
  });
});
