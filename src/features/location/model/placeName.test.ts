import { placeName } from './placeName';

describe('placeName', () => {
  it('prefers the city', () => {
    expect(placeName({ city: 'Graz', subregion: 'Graz-Umgebung', region: 'Steiermark' })).toBe(
      'Graz',
    );
  });

  it('falls back to subregion, then region', () => {
    expect(placeName({ city: null, subregion: 'Liezen', region: 'Steiermark' })).toBe('Liezen');
    expect(placeName({ city: null, subregion: null, region: 'Tirol' })).toBe('Tirol');
  });

  it('returns null without an address', () => {
    expect(placeName(undefined)).toBeNull();
  });
});
