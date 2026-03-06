import { motion } from "motion/react";

interface CongestionHeatmapProps {
  data: Array<{
    zone: string;
    level: number; // 0-100
    vehicles: number;
  }>;
}

export function CongestionHeatmap({ data }: CongestionHeatmapProps) {
  const getHeatColor = (level: number) => {
    if (level < 30) return "bg-green-500/30 border-green-500/50";
    if (level < 60) return "bg-yellow-500/30 border-yellow-500/50";
    if (level < 80) return "bg-orange-500/30 border-orange-500/50";
    return "bg-red-500/30 border-red-500/50";
  };

  const getHeatIntensity = (level: number) => {
    if (level < 30) return 0.3;
    if (level < 60) return 0.5;
    if (level < 80) return 0.7;
    return 1;
  };

  return (
    <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">Congestion Heatmap</h3>
      
      {/* Grid Layout */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {data.map((zone, index) => (
          <motion.div
            key={zone.zone}
            className={`p-4 rounded-lg border-2 ${getHeatColor(zone.level)} relative overflow-hidden`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              boxShadow: `0 0 ${zone.level / 5}px rgba(6, 182, 212, ${getHeatIntensity(zone.level)})`,
            }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Heat intensity background */}
            <motion.div
              className="absolute inset-0 bg-gradient-radial from-cyan-500/20 to-transparent"
              animate={{ opacity: [getHeatIntensity(zone.level) * 0.5, getHeatIntensity(zone.level), getHeatIntensity(zone.level) * 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-cyan-400">{zone.zone}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  zone.level < 30 ? "bg-green-500/20 text-green-400" :
                  zone.level < 60 ? "bg-yellow-500/20 text-yellow-400" :
                  zone.level < 80 ? "bg-orange-500/20 text-orange-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {zone.level}%
                </span>
              </div>
              
              <div className="text-xs text-zinc-400 mb-2">
                {zone.vehicles} vehicles
              </div>
              
              {/* Level bar */}
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${
                    zone.level < 30 ? "bg-green-500" :
                    zone.level < 60 ? "bg-yellow-500" :
                    zone.level < 80 ? "bg-orange-500" :
                    "bg-red-500"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${zone.level}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-xs text-zinc-400 pt-3 border-t border-zinc-700">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-green-500/50" />
          <span>Low</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-yellow-500/50" />
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-orange-500/50" />
          <span>High</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-red-500/50" />
          <span>Critical</span>
        </div>
      </div>
    </div>
  );
}
