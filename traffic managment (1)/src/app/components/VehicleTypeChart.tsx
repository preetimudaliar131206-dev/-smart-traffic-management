import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useMemo } from "react";

interface VehicleTypeChartProps {
  data: Array<{
    type: string;
    count: number;
    percentage: number;
  }>;
}

const COLORS = {
  Cars: "#06b6d4",
  Bikes: "#22c55e",
  Buses: "#eab308",
  Trucks: "#f97316",
};

export function VehicleTypeChart({ data }: VehicleTypeChartProps) {
  const chartData = useMemo(() => data, [data]);

  return (
    <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">Vehicle Type Distribution</h3>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width="50%" height={200} key="vehicle-type-container">
          <PieChart key="vehicle-type-pie">
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="count"
              key="pie-slice"
              isAnimationActive={false}
            >
              {chartData.map((entry) => (
                <Cell 
                  key={`cell-${entry.type}`} 
                  fill={COLORS[entry.type as keyof typeof COLORS]} 
                />
              ))}
            </Pie>
            <Tooltip
              key="tooltip"
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #06b6d4",
                borderRadius: "8px",
                color: "#ffffff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex-1 space-y-3">
          {chartData.map((item) => (
            <div key={item.type} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[item.type as keyof typeof COLORS] }}
                />
                <span className="text-sm text-zinc-300">{item.type}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono font-bold text-cyan-400">{item.count}</span>
                <span className="text-xs text-zinc-500 w-12 text-right">{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
