import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { ForecastDay, WeatherData } from "../types/weather";
import { formatConditionIcon, formatTemp } from "../utils/weather";
import WeatherCard from "./WeatherCard";

interface WeeklyForecastProps {
  data: WeatherData;
}

export default function WeeklyForecast({ data }: WeeklyForecastProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <WeatherCard>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Weekly outlook</p>
          <h2 className="mt-2 text-2xl text-white">Next 7 days</h2>
        </div>
        <span className="text-xs text-slate-300">Tap a day</span>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {data.forecast.forecastday.map((day) => (
          <DayRow
            key={day.date}
            day={day}
            isOpen={expanded === day.date}
            onToggle={() => setExpanded(expanded === day.date ? null : day.date)}
          />
        ))}
      </div>
    </WeatherCard>
  );
}

function DayRow({ day, isOpen, onToggle }: { day: ForecastDay; isOpen: boolean; onToggle: () => void }) {
  const date = new Date(day.date);
  const label = date.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });

  return (
    <div className="rounded-2xl surface-tile">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-2xl surface-tile-strong px-4 py-3 text-left text-sm text-slate-200"
      >
        <div>
          <div className="text-base font-medium text-white">{label}</div>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-300">
            <img
              src={formatConditionIcon(day.day.condition.icon)}
              alt={day.day.condition.text}
              className="h-6 w-6"
              loading="lazy"
            />
            <span>{day.day.condition.text}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-white">{formatTemp(day.day.maxtemp_c)}</div>
          <div className="text-xs text-slate-300">{formatTemp(day.day.mintemp_c)}</div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="grid gap-3 px-4 py-4 text-sm text-slate-200 md:grid-cols-3">
              <div className="surface-tile rounded-2xl px-4 py-3">
                <div className="text-xs text-slate-300">Avg Temp</div>
                <div className="text-lg text-white">{formatTemp(day.day.avgtemp_c)}</div>
              </div>
              <div className="surface-tile rounded-2xl px-4 py-3">
                <div className="text-xs text-slate-300">Rain Chance</div>
                <div className="text-lg text-white">{day.day.daily_chance_of_rain}%</div>
              </div>
              <div className="surface-tile rounded-2xl px-4 py-3">
                <div className="text-xs text-slate-300">Snow Chance</div>
                <div className="text-lg text-white">{day.day.daily_chance_of_snow}%</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
