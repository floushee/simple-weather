import { coarsenCoords } from './coarsenCoords';

describe('coarsenCoords', () => {
  it('rounds both coordinates to two decimals', () => {
    expect(coarsenCoords({ latitude: 47.070_714, longitude: 15.439_504 })).toEqual({
      latitude: 47.07,
      longitude: 15.44,
    });
  });
});
