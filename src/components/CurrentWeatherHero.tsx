import { motion } from "framer-motion";
import type { WeatherData } from "../types/weather";
import { formatConditionIcon, formatTemp } from "../utils/weather";
import WeatherCard from "./WeatherCard";

interface CurrentWeatherHeroProps {
  data: WeatherData;
  dayPart: string;
}

export default function CurrentWeatherHero({ data, dayPart }: CurrentWeatherHeroProps) {
  const today = data.forecast.forecastday[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <WeatherCard className="relative overflow-hidden">
        <motion.div
          className="absolute -right-12 top-4 h-40 w-40 rounded-full bg-white/10 blur-3xl"
          animate={{ y: [0, -10, 0], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <div className="relative z-10 flex flex-col gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-300">{dayPart}</p>
            <h1 className="text-4xl font-semibold text-white md:text-5xl">
              {data.location.name}
            </h1>
            <p className="text-sm text-slate-300">
              {data.location.region}, {data.location.country}
            </p>
          </div>

          <div className="flex items-end gap-6">
            <div className="text-7xl font-semibold tracking-tight text-white md:text-8xl">
              {formatTemp(data.current.temp_c)}
            </div>
            <div className="text-sm text-slate-300">
              <div className="flex items-center gap-4 text-lg font-medium text-white">
                <img
                  src={formatConditionIcon(data.current.condition.icon)}
                  alt={data.current.condition.text}
                  className="h-14 w-14 md:h-20 md:w-20"
                  loading="lazy"
                />
                <span>{data.current.condition.text}</span>
              </div>
              <div>Feels like {formatTemp(data.current.feelslike_c)}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-slate-200">
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-300">High / Low</div>
              <div className="mt-2 text-lg text-white">
                {formatTemp(today.day.maxtemp_c)} / {formatTemp(today.day.mintemp_c)}
              </div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Humidity</div>
              <div className="mt-2 text-lg text-white">{data.current.humidity}%</div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Wind</div>
              <div className="mt-2 text-lg text-white">{data.current.wind_kph} km/h</div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Sunrise</div>
              <div className="mt-2 text-lg text-white">{today.astro.sunrise}</div>
            </div>
          </div>
        </div>
      </WeatherCard>

      <div className="flex flex-col gap-6">
        <WeatherCard>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Atmosphere</div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-200">
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs text-slate-300">UV Index</div>
              <div className="text-lg text-white">{data.current.uv}</div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs text-slate-300">Rain Chance</div>
              <div className="text-lg text-white">{today.day.daily_chance_of_rain}%</div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs text-slate-300">Sunset</div>
              <div className="text-lg text-white">{today.astro.sunset}</div>
            </div>
            <div className="surface-tile rounded-2xl px-4 py-3">
              <div className="text-xs text-slate-300">Snow Chance</div>
              <div className="text-lg text-white">{today.day.daily_chance_of_snow}%</div>
            </div>
          </div>
        </WeatherCard>

        <WeatherCard>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-300">Today highlights</div>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            {data.forecast.forecastday[0].hour.slice(0, 4).map((hour) => (
              <div
                key={hour.time}
                className="surface-tile flex items-center justify-between rounded-2xl px-4 py-2"
              >
                <span>{new Date(hour.time).toLocaleTimeString([], { hour: "numeric" })}</span>
                <img
                  src={formatConditionIcon(hour.condition.icon)}
                  alt={hour.condition.text}
                  className="h-7 w-7"
                  loading="lazy"
                />
                <span className="text-white">{formatTemp(hour.temp_c)}</span>
                <span className="text-xs text-slate-300">{hour.condition.text}</span>
              </div>
            ))}
          </div>
        </WeatherCard>
      </div>
    </div>
  );
}
