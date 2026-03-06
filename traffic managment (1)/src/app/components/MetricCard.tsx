import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  color?: "cyan" | "green" | "red" | "yellow" | "purple";
}

export function MetricCard({ title, value, icon: Icon, trend, color = "cyan" }: MetricCardProps) {
  const colorClasses = {
    cyan: "border-cyan-500/30 bg-cyan-500/5",
    green: "border-green-500/30 bg-green-500/5",
    red: "border-red-500/30 bg-red-500/5",
    yellow: "border-yellow-500/30 bg-yellow-500/5",
    purple: "border-purple-500/30 bg-purple-500/5",
  };

  const iconColors = {
    cyan: "text-cyan-400",
    green: "text-green-400",
    red: "text-red-400",
    yellow: "text-yellow-400",
    purple: "text-purple-400",
  };

  return (
    <motion.div
      className={`p-4 rounded-lg border ${colorClasses[color]} backdrop-blur-sm`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-zinc-400 mb-1">{title}</p>
          <p className={`text-3xl font-bold ${iconColors[color]}`}>{value}</p>
        </div>
        <div className={`p-2 rounded-lg bg-zinc-800/50 ${iconColors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-1">
          <span
            className={`text-xs ${
              trend === "up"
                ? "text-green-400"
                : trend === "down"
                ? "text-red-400"
                : "text-zinc-400"
            }`}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} 
            {trend === "up" ? "Increasing" : trend === "down" ? "Decreasing" : "Stable"}
          </span>
        </div>
      )}
    </motion.div>
  );
}
