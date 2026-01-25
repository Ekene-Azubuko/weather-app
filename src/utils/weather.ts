import type { WeatherAstro, WeatherCondition } from "../types/weather";

export type ConditionGroup =
  | "clear"
  | "cloudy"
  | "rain"
  | "snow"
  | "thunder"
  | "fog";

const conditionCodeMap: Record<ConditionGroup, number[]> = {
  clear: [1000],
  cloudy: [1003, 1006, 1009],
  rain: [1063, 1150, 1153, 1180, 1183, 1186, 1189, 1192, 1195, 1207, 1240, 1243, 1246],
  snow: [1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258],
  thunder: [1087, 1273, 1276, 1279, 1282],
  fog: [1030, 1135, 1147],
};

export function getConditionGroup(condition?: WeatherCondition): ConditionGroup {
  if (!condition) return "clear";
  const code = condition.code;
  const match = Object.entries(conditionCodeMap).find(([, codes]) => codes.includes(code));
  if (match) return match[0] as ConditionGroup;
  if (code >= 1180 && code <= 1201) return "rain";
  if (code >= 1210 && code <= 1258) return "snow";
  if (code >= 1270) return "thunder";
  return "cloudy";
}

export type DayPart = "morning" | "afternoon" | "evening" | "night";

export function getDayPart(localtime: string, astro: WeatherAstro): DayPart {
  const hour = new Date(localtime.replace(" ", "T")).getHours();
  const sunrise = parseTime(astro.sunrise);
  const sunset = parseTime(astro.sunset);

  if (hour < sunrise - 1) return "night";
  if (hour < 12) return "morning";
  if (hour < sunset - 2) return "afternoon";
  if (hour < sunset + 1) return "evening";
  return "night";
}

export function parseTime(value: string): number {
  const [time, meridiem] = value.split(" ");
  const [rawHour, rawMinute] = time.split(":").map(Number);
  let hour = rawHour % 12;
  if (meridiem?.toLowerCase() === "pm") hour += 12;
  const minute = rawMinute || 0;
  return hour + minute / 60;
}

export function formatTemp(temp: number): string {
  return `${Math.round(temp)}°`;
}

export function formatTime(time: string): string {
  const date = new Date(time.replace(" ", "T"));
  return date.toLocaleTimeString([], { hour: "numeric" });
}

export function formatConditionIcon(icon: string): string {
  if (!icon) return "";
  if (icon.startsWith("http")) return icon;
  if (icon.startsWith("//")) return `https:${icon}`;
  return `https://${icon.replace(/^\/+/, "")}`;
}
