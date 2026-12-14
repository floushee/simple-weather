export type WeatherErrorKind = 'network' | 'http' | 'invalidResponse';

export class WeatherError extends Error {
  readonly kind: WeatherErrorKind;

  constructor(kind: WeatherErrorKind) {
    super(`Weather request failed: ${kind}`);
    this.name = 'WeatherError';
    this.kind = kind;
  }
}
