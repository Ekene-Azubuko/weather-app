import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

interface PullToRefreshProps {
  onRefresh: () => void | Promise<void>;
  isRefreshing: boolean;
  children: React.ReactNode;
}

export default function PullToRefresh({ onRefresh, isRefreshing, children }: PullToRefreshProps) {
  const controls = useAnimation();

  useEffect(() => {
    if (isRefreshing) {
      controls.start({ y: 24 });
    } else {
      controls.start({ y: 0 });
    }
  }, [controls, isRefreshing]);

  return (
    <motion.div
      drag="y"
      dragConstraints={{ top: 0, bottom: 120 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (info.offset.y > 80) onRefresh();
      }}
      animate={controls}
      className="relative"
    >
      <div className="pointer-events-none absolute -top-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs text-slate-200">
        <span className={`h-2 w-2 rounded-full ${isRefreshing ? "bg-white" : "bg-white/40"}`} />
        <span>{isRefreshing ? "Refreshing" : "Pull to refresh"}</span>
      </div>
      {children}
    </motion.div>
  );
}
