export interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  localtime: string;
  tz_id: string;
}

export interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

export interface WeatherCurrent {
  temp_c: number;
  feelslike_c: number;
  wind_kph: number;
  humidity: number;
  uv: number;
  is_day: number;
  condition: WeatherCondition;
}

export interface WeatherAstro {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
}

export interface WeatherHour {
  time: string;
  temp_c: number;
  is_day: number;
  chance_of_rain: number;
  chance_of_snow: number;
  condition: WeatherCondition;
}

export interface WeatherDay {
  maxtemp_c: number;
  mintemp_c: number;
  avgtemp_c: number;
  condition: WeatherCondition;
  daily_chance_of_rain: number;
  daily_chance_of_snow: number;
}

export interface ForecastDay {
  date: string;
  day: WeatherDay;
  astro: WeatherAstro;
  hour: WeatherHour[];
}

export interface WeatherForecast {
  forecastday: ForecastDay[];
}

export interface WeatherData {
  location: WeatherLocation;
  current: WeatherCurrent;
  forecast: WeatherForecast;
}

export interface CitySuggestion {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
}
