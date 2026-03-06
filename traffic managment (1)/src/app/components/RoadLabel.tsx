import { motion } from "motion/react";
import { Clock, Car, Activity } from "lucide-react";

interface RoadLabelProps {
  direction: "north" | "south" | "east" | "west";
  vehicleCount: number;
  waitTime: number;
  density: number; // 0-100
}

export function RoadLabel({ direction, vehicleCount, waitTime, density }: RoadLabelProps) {
  const getPosition = () => {
    switch (direction) {
      case "north":
        return "top-2 left-1/2 -translate-x-1/2";
      case "south":
        return "bottom-2 left-1/2 -translate-x-1/2";
      case "east":
        return "right-2 top-1/2 -translate-y-1/2";
      case "west":
        return "left-2 top-1/2 -translate-y-1/2";
    }
  };

  const getDensityColor = () => {
    if (density < 30) return "text-green-400 bg-green-500/10 border-green-500/30";
    if (density < 70) return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
    return "text-red-400 bg-red-500/10 border-red-500/30";
  };

  const getDirectionLabel = () => {
    return direction.charAt(0).toUpperCase() + direction.slice(1);
  };

  return (
    <motion.div
      className={`absolute ${getPosition()} z-10`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="bg-zinc-900/95 backdrop-blur-md rounded-lg border border-cyan-500/30 p-2 shadow-lg min-w-[140px]">
        {/* Direction Header */}
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-zinc-700">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-cyan-400">{getDirectionLabel()} Bound</span>
        </div>

        {/* Metrics */}
        <div className="space-y-1.5">
          {/* Vehicle Count */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Car className="w-3 h-3 text-zinc-400" />
              <span className="text-zinc-400">Vehicles</span>
            </div>
            <span className="font-bold text-cyan-400">{vehicleCount}</span>
          </div>

          {/* Wait Time */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-zinc-400" />
              <span className="text-zinc-400">Wait</span>
            </div>
            <span className="font-bold text-cyan-400">{waitTime}s</span>
          </div>

          {/* Density */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-zinc-400" />
              <span className="text-zinc-400">Density</span>
            </div>
            <span className={`font-bold ${getDensityColor().split(' ')[0]}`}>{density}%</span>
          </div>

          {/* Density Bar */}
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mt-2">
            <motion.div
              className={`h-full ${
                density < 30 ? "bg-green-500" : density < 70 ? "bg-yellow-500" : "bg-red-500"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${density}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
