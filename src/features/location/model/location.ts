export type Coords = {
  latitude: number;
  longitude: number;
};

export type Place = {
  coords: Coords;
  /** City or region name; null when the device could not resolve one. */
  name: string | null;
};
