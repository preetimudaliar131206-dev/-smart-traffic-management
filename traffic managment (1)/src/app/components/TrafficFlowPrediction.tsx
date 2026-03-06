import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useMemo } from "react";
import { TrendingUp } from "lucide-react";

interface TrafficFlowPredictionProps {
  data: Array<{
    id: number;
    time: string;
    current: number | null;
    predicted: number;
    confidence: number;
  }>;
}

export function TrafficFlowPrediction({ data }: TrafficFlowPredictionProps) {
  const chartData = useMemo(() => data, [data]);
  
  const avgPredicted = useMemo(() => {
    const predictions = chartData.filter(d => d.predicted).map(d => d.predicted);
    return Math.round(predictions.reduce((a, b) => a + b, 0) / predictions.length);
  }, [chartData]);

  const trend = useMemo(() => {
    const lastFive = chartData.slice(-5).map(d => d.predicted);
    const trend = lastFive[lastFive.length - 1] - lastFive[0];
    return trend > 0 ? "increasing" : trend < 0 ? "decreasing" : "stable";
  }, [chartData]);

  return (
    <div className="p-4 rounded-lg border border-purple-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-purple-400">Traffic Flow Prediction (15 min)</h3>
        <div className="flex items-center gap-2 text-xs">
          <TrendingUp className={`w-4 h-4 ${
            trend === "increasing" ? "text-orange-400" : 
            trend === "decreasing" ? "text-green-400" : 
            "text-zinc-400"
          }`} />
          <span className="text-zinc-400">Avg: <span className="text-purple-400 font-bold">{avgPredicted}</span> vehicles</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200} key="flow-prediction-container">
        <AreaChart data={chartData} key="flow-prediction-chart">
          <defs>
            <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" key="grid" />
          <XAxis 
            dataKey="time" 
            stroke="#9ca3af" 
            style={{ fontSize: "11px" }} 
            key="xaxis"
          />
          <YAxis 
            stroke="#9ca3af" 
            style={{ fontSize: "11px" }} 
            key="yaxis"
          />
          <Tooltip
            key="tooltip"
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #a855f7",
              borderRadius: "8px",
              color: "#ffffff",
            }}
          />
          <Area
            key="area-current"
            type="monotone"
            dataKey="current"
            stroke="#06b6d4"
            strokeWidth={2}
            fill="url(#colorCurrent)"
            name="Current"
            isAnimationActive={false}
            connectNulls
          />
          <Area
            key="area-predicted"
            type="monotone"
            dataKey="predicted"
            stroke="#a855f7"
            strokeWidth={2}
            strokeDasharray="5 5"
            fill="url(#colorPredicted)"
            name="Predicted"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Confidence Indicator */}
      <div className="mt-3 pt-3 border-t border-zinc-700">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-zinc-400">Prediction Confidence</span>
          <span className="text-purple-400 font-bold">
            {chartData[chartData.length - 1]?.confidence || 0}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300"
            style={{ width: `${chartData[chartData.length - 1]?.confidence || 0}%` }}
          />
        </div>
      </div>
    </div>
  );
}
