import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { BarChart3, Radio, LogOut, Map, MapPin, Camera } from "lucide-react";
import { AnalyticsDashboard } from "../components/AnalyticsDashboard";
import { motion } from "motion/react";

export function DashboardPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Admin";

  const [totalVehicles, setTotalVehicles] = useState(160);

  const [vehicleCounts, setVehicleCounts] = useState({
    north: 42,
    south: 38,
    east: 51,
    west: 29,
  });

  const [densities, setDensities] = useState({
    north: 65,
    south: 42,
    east: 78,
    west: 28,
  });

  const [trafficDensityData, setTrafficDensityData] = useState([
    { id: 1, time: "10:00", north: 35, south: 42, east: 38, west: 25 },
    { id: 2, time: "10:05", north: 38, south: 40, east: 45, west: 28 },
    { id: 3, time: "10:10", north: 42, south: 38, east: 51, west: 29 },
    { id: 4, time: "10:15", north: 45, south: 35, east: 48, west: 32 },
    { id: 5, time: "10:20", north: 40, south: 38, east: 52, west: 30 },
    { id: 6, time: "10:25", north: 43, south: 40, east: 49, west: 31 },
  ]);

  const [vehicleTypeData, setVehicleTypeData] = useState([
    { type: "Cars", count: 89, percentage: 56 },
    { type: "Bikes", count: 38, percentage: 24 },
    { type: "Buses", count: 19, percentage: 12 },
    { type: "Trucks", count: 14, percentage: 8 },
  ]);

  const [heatmapData, setHeatmapData] = useState([
    { zone: "North Zone", level: 65, vehicles: 42 },
    { zone: "South Zone", level: 42, vehicles: 38 },
    { zone: "East Zone", level: 78, vehicles: 51 },
    { zone: "West Zone", level: 28, vehicles: 29 },
  ]);

  const [flowPredictionData, setFlowPredictionData] = useState([
    { id: 1, time: "Now", current: 160, predicted: 160, confidence: 95 },
    { id: 2, time: "+3m", current: 165, predicted: 168, confidence: 93 },
    { id: 3, time: "+6m", current: 172, predicted: 175, confidence: 90 },
    { id: 4, time: "+9m", current: null, predicted: 182, confidence: 85 },
    { id: 5, time: "+12m", current: null, predicted: 188, confidence: 82 },
    { id: 6, time: "+15m", current: null, predicted: 195, confidence: 78 },
  ]);

  const [dataIdCounter, setDataIdCounter] = useState(7);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/");
  };

  // Update traffic density chart
  useEffect(() => {
    const interval = setInterval(() => {
      setDataIdCounter((prevCounter) => {
        setTrafficDensityData((prev) => {
          const newData = [...prev.slice(1)];
          const lastTime = prev[prev.length - 1].time;
          const [hours, minutes] = lastTime.split(":").map(Number);
          const newMinutes = minutes + 5;
          const newHours = hours + Math.floor(newMinutes / 60);
          const formattedTime = `${newHours}:${String(newMinutes % 60).padStart(2, "0")}`;

          newData.push({
            id: prevCounter,
            time: formattedTime,
            north: Math.floor(Math.random() * 20) + 35,
            south: Math.floor(Math.random() * 20) + 30,
            east: Math.floor(Math.random() * 20) + 40,
            west: Math.floor(Math.random() * 20) + 25,
          });

          return newData;
        });
        return prevCounter + 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Update vehicle counts
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleCounts({
        north: Math.floor(Math.random() * 30) + 30,
        south: Math.floor(Math.random() * 30) + 25,
        east: Math.floor(Math.random() * 30) + 35,
        west: Math.floor(Math.random() * 30) + 20,
      });

      setDensities({
        north: Math.floor(Math.random() * 30) + 50,
        south: Math.floor(Math.random() * 30) + 30,
        east: Math.floor(Math.random() * 30) + 60,
        west: Math.floor(Math.random() * 30) + 20,
      });

      setTotalVehicles(Math.floor(Math.random() * 40) + 150);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Update analytics data
  useEffect(() => {
    const interval = setInterval(() => {
      const total = totalVehicles;
      const carCount = Math.floor(total * (0.54 + Math.random() * 0.08));
      const bikeCount = Math.floor(total * (0.22 + Math.random() * 0.06));
      const busCount = Math.floor(total * (0.10 + Math.random() * 0.04));
      const truckCount = total - carCount - bikeCount - busCount;

      setVehicleTypeData([
        { type: "Cars", count: carCount, percentage: Math.round((carCount / total) * 100) },
        { type: "Bikes", count: bikeCount, percentage: Math.round((bikeCount / total) * 100) },
        { type: "Buses", count: busCount, percentage: Math.round((busCount / total) * 100) },
        { type: "Trucks", count: truckCount, percentage: Math.round((truckCount / total) * 100) },
      ]);

      setHeatmapData([
        { zone: "North Zone", level: densities.north, vehicles: vehicleCounts.north },
        { zone: "South Zone", level: densities.south, vehicles: vehicleCounts.south },
        { zone: "East Zone", level: densities.east, vehicles: vehicleCounts.east },
        { zone: "West Zone", level: densities.west, vehicles: vehicleCounts.west },
      ]);

      setFlowPredictionData((prev) => {
        const newData = prev.map((item, idx) => {
          if (idx === 0) {
            return { ...item, current: totalVehicles, predicted: totalVehicles };
          } else if (idx === 1) {
            return { ...item, current: totalVehicles + Math.floor(Math.random() * 10), predicted: totalVehicles + 8 };
          } else if (idx === 2) {
            return { ...item, current: totalVehicles + Math.floor(Math.random() * 15), predicted: totalVehicles + 15 };
          } else {
            return { ...item, predicted: totalVehicles + (idx * 5) + Math.floor(Math.random() * 10) };
          }
        });
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [totalVehicles, vehicleCounts, densities]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 md:p-6">
      {/* Header with Navigation */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <BarChart3 className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-purple-400">Analytics Dashboard</h1>
              <p className="text-sm text-zinc-400">Real-time Traffic Analytics & Predictions</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => navigate("/map")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Radio className="w-5 h-5" />
              <span>Intersection</span>
            </motion.button>

            <motion.button
              onClick={() => navigate("/city-map")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin className="w-5 h-5" />
              <span>City Map</span>
            </motion.button>

            <motion.button
              onClick={() => navigate("/detection")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Camera className="w-5 h-5" />
              <span>Detection</span>
            </motion.button>

            <div className="px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700 text-sm text-zinc-400">
              <span className="text-purple-400 font-medium">{username}</span>
            </div>

            <motion.button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </motion.button>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-zinc-400">System Online</span>
          </div>
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-zinc-400">Live Data Stream Active</span>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <AnalyticsDashboard
        trafficDensityData={trafficDensityData}
        vehicleTypeData={vehicleTypeData}
        congestionData={heatmapData}
        flowPredictionData={flowPredictionData}
      />
    </div>
  );
}