// Raw Open-Meteo forecast response for the fields we request (see weatherService.ts).
// Forecast values can be null when a model has no data for that time.
type Series = (number | null)[];

export type OpenMeteoResponse = {
  current: {
    time: string;
    temperature_2m: number;
    weather_code: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: Series;
    precipitation: Series;
    precipitation_probability: Series;
    sunshine_duration: Series;
    uv_index: Series;
    weather_code: Series;
    is_day: Series;
  };
  daily: {
    time: string[];
    temperature_2m_max: Series;
    temperature_2m_min: Series;
    precipitation_sum: Series;
    precipitation_probability_max: Series;
    sunshine_duration: Series;
    uv_index_max: Series;
    weather_code: Series;
    sunrise: string[];
    sunset: string[];
  };
};
