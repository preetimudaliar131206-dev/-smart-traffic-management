import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useMemo } from "react";

interface PredictionChartProps {
  data: Array<{
    id: number;
    time: string;
    predicted: number;
    actual: number;
  }>;
}

export function PredictionChart({ data }: PredictionChartProps) {
  const chartData = useMemo(() => data, [data]);
  
  return (
    <div className="p-4 rounded-lg border border-purple-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-purple-400 mb-4">AI Prediction Analytics</h3>
      <ResponsiveContainer width="100%" height={250} key="prediction-container">
        <BarChart data={chartData} key="prediction-chart">
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" key="grid" />
          <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: "12px" }} key="xaxis" />
          <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} key="yaxis" />
          <Tooltip
            key="tooltip"
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #a855f7",
              borderRadius: "8px",
              color: "#ffffff",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px" }} key="legend" />
          <Bar key="bar-actual" dataKey="actual" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Actual" isAnimationActive={false} />
          <Bar key="bar-predicted" dataKey="predicted" fill="#a855f7" radius={[4, 4, 0, 0]} name="Predicted" isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}