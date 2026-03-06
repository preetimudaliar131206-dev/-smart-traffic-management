import { VehicleTypeChart } from "./VehicleTypeChart";
import { CongestionHeatmap } from "./CongestionHeatmap";
import { TrafficFlowPrediction } from "./TrafficFlowPrediction";
import { TrafficDensityChart } from "./TrafficDensityChart";
import { BarChart3 } from "lucide-react";

interface AnalyticsDashboardProps {
  trafficDensityData: Array<{
    id: number;
    time: string;
    north: number;
    south: number;
    east: number;
    west: number;
  }>;
  vehicleTypeData: Array<{
    type: string;
    count: number;
    percentage: number;
  }>;
  congestionData: Array<{
    zone: string;
    level: number;
    vehicles: number;
  }>;
  flowPredictionData: Array<{
    id: number;
    time: string;
    current: number | null;
    predicted: number;
    confidence: number;
  }>;
}

export function AnalyticsDashboard({
  trafficDensityData,
  vehicleTypeData,
  congestionData,
  flowPredictionData,
}: AnalyticsDashboardProps) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-cyan-400">Traffic Analytics Dashboard</h2>
          <p className="text-sm text-zinc-400">AI-Powered Real-time Traffic Optimization</p>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Traffic Density Over Time */}
        <div className="lg:col-span-2">
          <TrafficDensityChart data={trafficDensityData} />
        </div>

        {/* Vehicle Type Distribution */}
        <VehicleTypeChart data={vehicleTypeData} />

        {/* Congestion Heatmap */}
        <CongestionHeatmap data={congestionData} />

        {/* Traffic Flow Prediction */}
        <div className="lg:col-span-2">
          <TrafficFlowPrediction data={flowPredictionData} />
        </div>
      </div>
    </div>
  );
}
