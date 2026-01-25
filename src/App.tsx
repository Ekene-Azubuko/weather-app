import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import CurrentWeatherHero from "./components/CurrentWeatherHero";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import WeatherBackground from "./components/WeatherBackground";
import SearchBar from "./components/SearchBar";
import LoadingSkeleton from "./components/LoadingSkeleton";
import { useWeather } from "./hooks/useWeather";
import { useWeatherStore } from "./store/weatherStore";
import { getDayPart } from "./utils/weather";
import type { WeatherHour } from "./types/weather";

const views = ["today", "hourly", "weekly"] as const;
export type ViewKey = (typeof views)[number];

export default function App() {
  const [view, setView] = useState<ViewKey>("today");
  const [scrubbedHour, setScrubbedHour] = useState<WeatherHour | null>(null);
  const selectedCity = useWeatherStore((s) => s.selectedCity);
  const { data, status, error, refresh } = useWeather();

  const dayPart = useMemo(() => {
    if (!data) return "night";
    return getDayPart(data.location.localtime, data.forecast.forecastday[0].astro);
  }, [data]);

  const heroKey = `${selectedCity.name}-${view}`;

  useEffect(() => {
    if (view !== "hourly") setScrubbedHour(null);
  }, [view]);

  return (
    <div className="app-shell relative min-h-screen overflow-hidden text-slate-100">
      <WeatherBackground
        data={data}
        dayPart={dayPart}
        isLoading={status === "loading"}
        scrubbedHour={scrubbedHour}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 pb-16 pt-6 md:px-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.4em] text-slate-300/80">Weather</span>
            <span className="text-lg text-slate-200/80">Real-time forecast</span>
          </div>
          <SearchBar />
        </header>

        <nav className="surface-soft flex items-center gap-2 rounded-full px-2 py-2">
          {views.map((key) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`relative rounded-full px-5 py-2 text-sm uppercase tracking-[0.2em] transition ${
                view === key ? "text-white" : "text-slate-300/70"
              }`}
            >
              {view === key && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-white/15"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span className="relative z-10">{key}</span>
            </button>
          ))}
        </nav>

        {status === "loading" && !data && <LoadingSkeleton />}
        {status === "error" && (
          <div className="surface-card rounded-3xl p-8 text-center text-slate-200">
            <p className="text-lg font-semibold">Unable to load weather.</p>
            <p className="text-sm text-slate-300/80">{error}</p>
            <button
              onClick={refresh}
              className="btn-secondary mt-4 rounded-full px-5 py-2 text-sm"
            >
              Try again
            </button>
          </div>
        )}

        {data && (
          <AnimatePresence mode="wait">
            {view === "today" && (
              <motion.div
                key={heroKey}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <CurrentWeatherHero data={data} dayPart={dayPart} />
              </motion.div>
            )}
            {view === "hourly" && (
              <motion.div
                key="hourly"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <HourlyForecast data={data} onScrubHour={setScrubbedHour} />
              </motion.div>
            )}
            {view === "weekly" && (
              <motion.div
                key="weekly"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <WeeklyForecast data={data} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
