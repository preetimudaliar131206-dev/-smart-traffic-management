import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CongestionData {
  direction: string;
  level: number;
  trend: "up" | "down" | "stable";
  waitTime: number;
}

interface CongestionPanelProps {
  data: CongestionData[];
}

export function CongestionPanel({ data }: CongestionPanelProps) {
  const getCongestionColor = (level: number) => {
    if (level < 30) return "text-green-400";
    if (level < 70) return "text-yellow-400";
    return "text-red-400";
  };

  const getCongestionBgColor = (level: number) => {
    if (level < 30) return "bg-green-500";
    if (level < 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">Congestion Levels</h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.direction} className="p-3 rounded bg-zinc-800/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-300">{item.direction}</span>
                {item.trend === "up" && <TrendingUp className="w-3 h-3 text-red-400" />}
                {item.trend === "down" && <TrendingDown className="w-3 h-3 text-green-400" />}
                {item.trend === "stable" && <Minus className="w-3 h-3 text-zinc-400" />}
              </div>
              <span className={`text-sm font-bold ${getCongestionColor(item.level)}`}>
                {item.level}%
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden mb-2">
              <motion.div
                className={`h-full ${getCongestionBgColor(item.level)}`}
                initial={{ width: 0 }}
                animate={{ width: `${item.level}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-xs text-zinc-400">
              Avg Wait: <span className="text-cyan-400 font-semibold">{item.waitTime}s</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
