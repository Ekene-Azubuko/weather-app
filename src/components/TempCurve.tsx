import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { WeatherHour } from "../types/weather";
import { formatTemp, formatTime } from "../utils/weather";

interface TempCurveProps {
  hours: WeatherHour[];
  onScrub?: (hour: WeatherHour) => void;
}

export default function TempCurve({ hours, onScrub }: TempCurveProps) {
  const width = 560;
  const height = 180;
  const paddingX = 20;
  const paddingY = 24;
  const [activeIndex, setActiveIndex] = useState(0);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const temps = hours.map((hour) => hour.temp_c);
  const minTemp = Math.min(...temps) - 2;
  const maxTemp = Math.max(...temps) + 2;

  const points = useMemo(() => {
    return hours.map((hour, index) => {
      const x = paddingX + (index / (hours.length - 1)) * (width - paddingX * 2);
      const y =
        height -
        paddingY -
        ((hour.temp_c - minTemp) / (maxTemp - minTemp)) * (height - paddingY * 2);
      return { x, y, hour };
    });
  }, [hours, height, maxTemp, minTemp, paddingX, paddingY, width]);

  const path = useMemo(() => {
    return points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
      .join(" ");
  }, [points]);

  const areaPath = `${path} L ${width - paddingX} ${height - paddingY} L ${paddingX} ${height - paddingY} Z`;

  useEffect(() => {
    const hour = hours[activeIndex];
    onScrub?.(hour);
  }, [activeIndex, hours, onScrub]);

  const handlePointer = (clientX: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const ratio = Math.min(1, Math.max(0, (x - paddingX) / (width - paddingX * 2)));
    const index = Math.round(ratio * (hours.length - 1));
    setActiveIndex(index);
  };

  const activePoint = points[activeIndex];

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="h-48 w-full"
        onPointerDown={(event) => handlePointer(event.clientX)}
        onPointerMove={(event) => {
          if (event.buttons === 1) handlePointer(event.clientX);
        }}
        onPointerLeave={() => setActiveIndex(0)}
      >
        <defs>
          <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(148,197,255,0.6)" />
            <stop offset="100%" stopColor="rgba(148,197,255,0.05)" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#tempGradient)" />
        <path d={path} stroke="rgba(226,232,240,0.8)" strokeWidth="3" fill="none" />
        {points.map((point) => (
          <circle key={point.x} cx={point.x} cy={point.y} r={2.5} fill="rgba(226,232,240,0.5)" />
        ))}
        <motion.circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={6}
          fill="#fff"
          stroke="rgba(148,197,255,0.9)"
          strokeWidth={3}
        />
      </svg>

      <motion.div
        className="pointer-events-none absolute -top-1 rounded-2xl bg-white/15 px-4 py-2 text-xs text-white"
        style={{ left: activePoint.x - 36, top: activePoint.y - 48 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-sm font-semibold">{formatTemp(activePoint.hour.temp_c)}</div>
        <div className="text-[10px] text-slate-200">{formatTime(activePoint.hour.time)}</div>
      </motion.div>
    </div>
  );
}
