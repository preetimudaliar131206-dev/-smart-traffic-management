import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useMemo } from "react";

interface TrafficDensityChartProps {
  data: Array<{
    id: number;
    time: string;
    north: number;
    south: number;
    east: number;
    west: number;
  }>;
}

export function TrafficDensityChart({ data }: TrafficDensityChartProps) {
  const chartData = useMemo(() => data, [data]);
  
  return (
    <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-cyan-400 mb-4">Traffic Density Over Time</h3>
      <ResponsiveContainer width="100%" height={250} key="traffic-density-container">
        <LineChart data={chartData} key="traffic-density-chart">
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" key="grid" />
          <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: "12px" }} key="xaxis" />
          <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} key="yaxis" />
          <Tooltip
            key="tooltip"
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #06b6d4",
              borderRadius: "8px",
              color: "#ffffff",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px" }} key="legend" />
          <Line key="line-north" type="monotone" dataKey="north" stroke="#06b6d4" strokeWidth={2} dot={false} name="North" isAnimationActive={false} />
          <Line key="line-south" type="monotone" dataKey="south" stroke="#22c55e" strokeWidth={2} dot={false} name="South" isAnimationActive={false} />
          <Line key="line-east" type="monotone" dataKey="east" stroke="#eab308" strokeWidth={2} dot={false} name="East" isAnimationActive={false} />
          <Line key="line-west" type="monotone" dataKey="west" stroke="#a855f7" strokeWidth={2} dot={false} name="West" isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}