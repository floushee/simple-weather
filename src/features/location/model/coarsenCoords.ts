import type { Coords } from './location';

const DECIMALS = 2;

/** Rounds coordinates to about 1 km, so the exact position never leaves this module. */
export function coarsenCoords({ latitude, longitude }: Coords): Coords {
  return { latitude: round(latitude), longitude: round(longitude) };
}

function round(value: number): number {
  const factor = 10 ** DECIMALS;
  return Math.round(value * factor) / factor;
}
