export type AddressParts = {
  city: string | null;
  subregion: string | null;
  region: string | null;
};

/** Picks the most specific name from a reverse-geocoded address (small villages often lack a city). */
export function placeName(address: AddressParts | undefined): string | null {
  return address?.city ?? address?.subregion ?? address?.region ?? null;
}
