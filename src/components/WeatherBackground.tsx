import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { WeatherData, WeatherHour } from "../types/weather";
import { getConditionGroup, type ConditionGroup, type DayPart } from "../utils/weather";

interface WeatherBackgroundProps {
  data: WeatherData | null;
  dayPart: DayPart;
  isLoading: boolean;
  scrubbedHour?: WeatherHour | null;
}

const gradients: Record<ConditionGroup, Record<DayPart, string[]>> = {
  clear: {
    morning: ["#10203d", "#345c8a", "#f7c97f"],
    afternoon: ["#0f1a30", "#2b6cc9", "#ffcf88"],
    evening: ["#1a1235", "#4c1d95", "#f59e9e"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
  cloudy: {
    morning: ["#1c2433", "#3d4c63", "#8aa2be"],
    afternoon: ["#172030", "#394152", "#9aa4b2"],
    evening: ["#111827", "#374151", "#6b7280"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
  rain: {
    morning: ["#101b2b", "#1f3a5f", "#557aa3"],
    afternoon: ["#0f172a", "#1e3a5f", "#5b7aa6"],
    evening: ["#0b1220", "#1c2b44", "#415a77"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
  snow: {
    morning: ["#1a2333", "#4a627f", "#bcd5f2"],
    afternoon: ["#152235", "#3f5f84", "#cfe6ff"],
    evening: ["#111827", "#334155", "#94a3b8"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
  thunder: {
    morning: ["#0b1020", "#1c1b3a", "#4b3f72"],
    afternoon: ["#0b1020", "#1b1a3a", "#3b2f5c"],
    evening: ["#090e1b", "#1a1b3a", "#2e2652"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
  fog: {
    morning: ["#1b2331", "#3b4a5c", "#a0aab8"],
    afternoon: ["#19212e", "#374151", "#9ca3af"],
    evening: ["#111827", "#2f3947", "#6b7280"],
    night: ["#000000", "#05070f", "#0b1220"],
  },
};

export default function WeatherBackground({
  data,
  dayPart,
  isLoading,
  scrubbedHour,
}: WeatherBackgroundProps) {
  const condition = data?.current.condition;
  const group = getConditionGroup(condition);
  const colors = gradients[group][dayPart];
  const showPrecipitation = group === "rain" || group === "snow";
  const isDaytime = dayPart !== "night";
  const scrubIntensity = scrubbedHour ? Math.min(1, Math.max(0, scrubbedHour.temp_c / 40)) : 0;

  return (
    <div className="absolute inset-0">
      <motion.div
        key={`${dayPart}-${group}`}
        className="absolute inset-0"
        animate={{
          background: `radial-gradient(circle at top, ${colors[2]}, ${colors[1]} 40%, ${colors[0]} 80%)`,
        }}
        transition={{ duration: 1.5 }}
      />

      <div className="absolute inset-0 overflow-hidden">
        <div className="cloud top-24 left-10 opacity-40 animate-drift" />
        <div className="cloud top-40 left-2/3 opacity-30 animate-drift" />
        <div className="cloud top-20 left-1/2 opacity-20 animate-drift" />
      </div>

      {group === "clear" && isDaytime && (
        <>
          <div className="sun-orb" />
        </>
      )}
      {group === "clear" && !isDaytime && <div className="night-stars" />}
      {group === "cloudy" && <div className="cloud-haze" />}
      {group === "rain" && <div className="rain-mist" />}
      {group === "snow" && <div className="snow-glow" />}

      {group === "thunder" && (
        <motion.div
          className="absolute inset-0 bg-white/10"
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
        />
      )}

      {group === "fog" && (
        <motion.div
          className="absolute inset-0 bg-slate-200/20"
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      )}

      {scrubbedHour && (
        <motion.div
          className="absolute inset-0"
          animate={{
            background: `radial-gradient(circle at 60% 20%, rgba(255,200,120,${
              0.35 + scrubIntensity * 0.3
            }), transparent 70%)`,
            opacity: 0.5 + scrubIntensity * 0.4,
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {showPrecipitation && <PrecipitationCanvas type={group} />}

      {group === "rain" && (
        <div className="absolute inset-0 opacity-50">
          {Array.from({ length: 40 }).map((_, index) => (
            <span
              key={index}
              className="rain-streak"
              style={{
                left: `${(index * 7) % 100}%`,
                top: `${(index * 13) % 100}%`,
                animationDelay: `${(index % 10) * 0.08}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="noise-layer" />

      {isLoading && <div className="absolute inset-0 bg-black/30" />}
    </div>
  );
}

function PrecipitationCanvas({ type }: { type: "rain" | "snow" }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drops = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      velocity: type === "rain" ? 8 + Math.random() * 4 : 1 + Math.random() * 2,
      size: type === "rain" ? 12 : 3 + Math.random() * 3,
    }));

    let frameId = 0;
    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = "rgba(255,255,255,0.35)";
      context.fillStyle = "rgba(255,255,255,0.5)";

      drops.forEach((drop) => {
        if (type === "rain") {
          context.beginPath();
          context.moveTo(drop.x, drop.y);
          context.lineTo(drop.x + 2, drop.y + drop.size);
          context.stroke();
        } else {
          context.beginPath();
          context.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);
          context.fill();
        }

        drop.y += drop.velocity;
        if (drop.y > canvas.height) {
          drop.y = -10;
          drop.x = Math.random() * canvas.width;
        }
      });

      frameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, [type]);

  return <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />;
}
