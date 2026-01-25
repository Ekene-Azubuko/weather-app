import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CitySuggestion } from "../types/weather";

export interface WeatherState {
  selectedCity: CitySuggestion;
  favorites: CitySuggestion[];
  recents: CitySuggestion[];
  setSelectedCity: (city: CitySuggestion) => void;
  toggleFavorite: (city: CitySuggestion) => void;
  addRecent: (city: CitySuggestion) => void;
}

const defaultCity: CitySuggestion = {
  id: 0,
  name: "San Francisco",
  region: "California",
  country: "United States",
  lat: 37.7749,
  lon: -122.4194,
};

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      selectedCity: defaultCity,
      favorites: [],
      recents: [],
      setSelectedCity: (city) => {
        set({ selectedCity: city });
        get().addRecent(city);
      },
      toggleFavorite: (city) => {
        const favorites = get().favorites;
        const exists = favorites.some((item) => item.name === city.name && item.region === city.region);
        set({
          favorites: exists
            ? favorites.filter((item) => item.name !== city.name || item.region !== city.region)
            : [city, ...favorites].slice(0, 8),
        });
      },
      addRecent: (city) => {
        const recents = get().recents.filter(
          (item) => item.name !== city.name || item.region !== city.region
        );
        set({ recents: [city, ...recents].slice(0, 6) });
      },
    }),
    {
      name: "weather-store",
    }
  )
);
