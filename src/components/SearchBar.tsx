import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useWeatherStore } from "../store/weatherStore";
import type { CitySuggestion } from "../types/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string | undefined;

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const debounced = useDebouncedValue(query, 300);
  const { favorites, recents, setSelectedCity, toggleFavorite } = useWeatherStore();

  const hasQuery = debounced.trim().length > 1;

  useEffect(() => {
    if (!hasQuery || !API_KEY) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const fetchSuggestions = async () => {
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(
            debounced
          )}`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error("Search error");
        const data = (await response.json()) as CitySuggestion[];
        setSuggestions(data);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setSuggestions([]);
      }
    };

    fetchSuggestions();
    return () => controller.abort();
  }, [debounced, hasQuery]);

  const quickItems = useMemo(() => {
    const items = [...favorites, ...recents].filter(
      (item, index, array) =>
        array.findIndex((entry) => entry.name === item.name && entry.region === item.region) === index
    );
    return items.slice(0, 6);
  }, [favorites, recents]);

  const handleSelect = (city: CitySuggestion) => {
    setSelectedCity(city);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className="relative z-30 w-full max-w-md">
      <motion.div
        layout
        className="surface-soft flex items-center gap-3 rounded-full px-4 py-3"
        onClick={() => setIsOpen(true)}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-slate-300">Search</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Find a city"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        <motion.span
          animate={{ scale: isOpen ? 1.2 : 1 }}
          className="text-slate-300"
        >
          ⌕
        </motion.span>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="surface-card absolute left-0 right-0 z-40 mt-3 rounded-3xl p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-300">Cities</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-300/70"
              >
                close
              </button>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {(hasQuery ? suggestions : quickItems).map((city) => (
                <div
                  key={`${city.name}-${city.region}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelect(city)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSelect(city);
                  }}
                  className="interactive-row flex items-center justify-between rounded-2xl px-3 py-2 text-left text-sm text-slate-200"
                >
                  <div>
                    <div className="font-medium">{city.name}</div>
                    <div className="text-xs text-slate-400">
                      {city.region}, {city.country}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleFavorite(city);
                    }}
                    className="pill rounded-full px-3 py-1 text-xs"
                  >
                    {favorites.some((fav) => fav.name === city.name && fav.region === city.region)
                      ? "★"
                      : "☆"}
                  </button>
                </div>
              ))}
              {hasQuery && suggestions.length === 0 && (
                <div className="rounded-2xl surface-tile px-3 py-2 text-xs text-slate-300">
                  No results yet.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
