import { useEffect, useMemo, useState } from "react";
import type { WeatherData, WeatherHour } from "../types/weather";
import { formatConditionIcon, formatTemp, formatTime } from "../utils/weather";
import TempCurve from "./TempCurve";
import WeatherCard from "./WeatherCard";

interface HourlyForecastProps {
  data: WeatherData;
  onScrubHour?: (hour: WeatherHour) => void;
}

export default function HourlyForecast({ data, onScrubHour }: HourlyForecastProps) {
  const hours = data.forecast.forecastday[0].hour.slice(0, 12);
  const [activeHour, setActiveHour] = useState<WeatherHour>(hours[0]);

  const detail = useMemo(() => {
    return {
      rain: activeHour.chance_of_rain,
      snow: activeHour.chance_of_snow,
      condition: activeHour.condition.text,
      icon: activeHour.condition.icon,
    };
  }, [activeHour]);

  useEffect(() => {
    onScrubHour?.(activeHour);
  }, [activeHour, onScrubHour]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <WeatherCard className="relative">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Hourly curve</p>
            <h2 className="mt-2 text-2xl text-white">Temperature arc</h2>
          </div>
          <div className="pill rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">
            Drag to scrub
          </div>
        </div>

        <div className="mt-6">
          <TempCurve hours={hours} onScrub={setActiveHour} />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-slate-200">
          <div className="surface-tile rounded-2xl px-4 py-3">
            <div className="text-xs text-slate-300">Condition</div>
            <div className="mt-2 flex items-center gap-2 text-white">
              <img
                src={formatConditionIcon(detail.icon)}
                alt={detail.condition}
                className="h-6 w-6"
                loading="lazy"
              />
              <span>{detail.condition}</span>
            </div>
          </div>
          <div className="surface-tile rounded-2xl px-4 py-3">
            <div className="text-xs text-slate-300">Rain Chance</div>
            <div className="mt-1 text-white">{detail.rain}%</div>
          </div>
          <div className="surface-tile rounded-2xl px-4 py-3">
            <div className="text-xs text-slate-300">Snow Chance</div>
            <div className="mt-1 text-white">{detail.snow}%</div>
          </div>
        </div>
      </WeatherCard>

      <WeatherCard>
        <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Upcoming hours</div>
        <div className="mt-4 flex flex-col gap-3 text-sm text-slate-200">
          {hours.map((hour) => (
            <div
              key={hour.time}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                activeHour.time === hour.time ? "surface-tile-strong" : "surface-tile"
              }`}
            >
              <span>{formatTime(hour.time)}</span>
              <img
                src={formatConditionIcon(hour.condition.icon)}
                alt={hour.condition.text}
                className="h-6 w-6"
                loading="lazy"
              />
              <span className="text-white">{formatTemp(hour.temp_c)}</span>
              <span className="text-xs text-slate-300">{hour.condition.text}</span>
            </div>
          ))}
        </div>
      </WeatherCard>
    </div>
  );
}
