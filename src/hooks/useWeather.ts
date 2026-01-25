import { useCallback, useEffect, useMemo, useState } from "react";
import type { WeatherData } from "../types/weather";
import { useWeatherStore } from "../store/weatherStore";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string | undefined;

interface WeatherState {
  data: WeatherData | null;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
}

export function useWeather() {
  const selectedCity = useWeatherStore((s) => s.selectedCity);
  const [state, setState] = useState<WeatherState>({
    data: null,
    status: "idle",
    error: null,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const query = useMemo(() => {
    return `${selectedCity.lat},${selectedCity.lon}`;
  }, [selectedCity.lat, selectedCity.lon]);

  const fetchWeather = useCallback(async () => {
    if (!API_KEY) {
      setState({ data: null, status: "error", error: "Missing API key." });
      return;
    }
    setState((prev) => ({ ...prev, status: "loading", error: null }));
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=no`
      );
      if (!response.ok) throw new Error("Weather API error.");
      const payload = (await response.json()) as WeatherData;
      setState({ data: payload, status: "success", error: null });
    } catch (error) {
      setState({ data: null, status: "error", error: (error as Error).message });
    }
  }, [query]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchWeather();
    setIsRefreshing(false);
  }, [fetchWeather]);

  return {
    data: state.data,
    status: state.status,
    error: state.error,
    refresh,
    isRefreshing,
  };
}
