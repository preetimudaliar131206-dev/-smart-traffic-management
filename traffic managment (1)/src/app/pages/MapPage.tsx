import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Activity, Car, Clock, BarChart3, Radio, MapPin, LogOut, LayoutDashboard, Map, Camera } from "lucide-react";
import { IntersectionMap } from "../components/IntersectionMap";
import { MetricCard } from "../components/MetricCard";
import { TrafficDensityChart } from "../components/TrafficDensityChart";
import { PredictionChart } from "../components/PredictionChart";
import { AIStatusPanel } from "../components/AIStatusPanel";
import { CongestionPanel } from "../components/CongestionPanel";
import { motion } from "motion/react";

interface TrafficSignal {
  state: "red" | "yellow" | "green";
  countdown: number;
}

export function MapPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Admin";

  const [dataIdCounter, setDataIdCounter] = useState(7);

  const [signals, setSignals] = useState({
    north: { state: "red" as const, countdown: 30 },
    south: { state: "green" as const, countdown: 25 },
    east: { state: "red" as const, countdown: 30 },
    west: { state: "green" as const, countdown: 25 },
  });

  const [vehicleCounts, setVehicleCounts] = useState({
    north: 42,
    south: 38,
    east: 51,
    west: 29,
  });

  const [waitTimes, setWaitTimes] = useState({
    north: 48,
    south: 38,
    east: 62,
    west: 25,
  });

  const [densities, setDensities] = useState({
    north: 65,
    south: 42,
    east: 78,
    west: 28,
  });

  const [totalVehicles, setTotalVehicles] = useState(160);
  const [avgWaitTime, setAvgWaitTime] = useState(45);
  const [signalEfficiency, setSignalEfficiency] = useState(87);

  const [trafficDensityData, setTrafficDensityData] = useState([
    { id: 1, time: "10:00", north: 35, south: 42, east: 38, west: 25 },
    { id: 2, time: "10:05", north: 38, south: 40, east: 45, west: 28 },
    { id: 3, time: "10:10", north: 42, south: 38, east: 51, west: 29 },
    { id: 4, time: "10:15", north: 45, south: 35, east: 48, west: 32 },
    { id: 5, time: "10:20", north: 40, south: 38, east: 52, west: 30 },
    { id: 6, time: "10:25", north: 43, south: 40, east: 49, west: 31 },
  ]);

  const [predictionData] = useState([
    { id: 1, time: "10:30", predicted: 165, actual: 160 },
    { id: 2, time: "10:35", predicted: 175, actual: 172 },
    { id: 3, time: "10:40", predicted: 182, actual: 178 },
    { id: 4, time: "10:45", predicted: 190, actual: 188 },
    { id: 5, time: "10:50", predicted: 185, actual: 183 },
  ]);

  const [congestionData, setCongestionData] = useState([
    { direction: "North Bound", level: 65, trend: "up" as const, waitTime: 48 },
    { direction: "South Bound", level: 42, trend: "down" as const, waitTime: 38 },
    { direction: "East Bound", level: 78, trend: "up" as const, waitTime: 62 },
    { direction: "West Bound", level: 28, trend: "stable" as const, waitTime: 25 },
  ]);

  const [aiStatus] = useState({
    status: "optimal" as const,
    mode: "Adaptive Control",
    lastDecision: "Extended East-West green phase by 5s",
    confidence: 94,
  });

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/");
  };

  // Simulate traffic signal countdown and changes
  useEffect(() => {
    const interval = setInterval(() => {
      setSignals((prev) => {
        const newSignals = { ...prev };

        Object.keys(newSignals).forEach((direction) => {
          const signal = newSignals[direction as keyof typeof newSignals];
          signal.countdown -= 1;

          if (signal.countdown <= 0) {
            if (signal.state === "green") {
              signal.state = "yellow";
              signal.countdown = 3;
            } else if (signal.state === "yellow") {
              signal.state = "red";
              signal.countdown = 30;
            } else if (signal.state === "red") {
              const canTurnGreen =
                (direction === "north" || direction === "south") &&
                (newSignals.east.state === "red" && newSignals.west.state === "red") ||
                (direction === "east" || direction === "west") &&
                (newSignals.north.state === "red" && newSignals.south.state === "red");

              if (canTurnGreen) {
                signal.state = "green";
                signal.countdown = 25;
              } else {
                signal.countdown = 5;
              }
            }
          }
        });

        return newSignals;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Simulate vehicle count updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleCounts({
        north: Math.floor(Math.random() * 30) + 30,
        south: Math.floor(Math.random() * 30) + 25,
        east: Math.floor(Math.random() * 30) + 35,
        west: Math.floor(Math.random() * 30) + 20,
      });

      setWaitTimes({
        north: Math.floor(Math.random() * 20) + 40,
        south: Math.floor(Math.random() * 15) + 30,
        east: Math.floor(Math.random() * 25) + 50,
        west: Math.floor(Math.random() * 10) + 20,
      });

      setDensities({
        north: Math.floor(Math.random() * 30) + 50,
        south: Math.floor(Math.random() * 30) + 30,
        east: Math.floor(Math.random() * 30) + 60,
        west: Math.floor(Math.random() * 30) + 20,
      });

      setTotalVehicles(Math.floor(Math.random() * 40) + 150);
      setAvgWaitTime(Math.floor(Math.random() * 20) + 35);
      setSignalEfficiency(Math.floor(Math.random() * 15) + 82);

      setCongestionData([
        {
          direction: "North Bound",
          level: Math.floor(Math.random() * 30) + 50,
          trend: Math.random() > 0.5 ? "up" : "down",
          waitTime: Math.floor(Math.random() * 20) + 40,
        },
        {
          direction: "South Bound",
          level: Math.floor(Math.random() * 30) + 30,
          trend: Math.random() > 0.5 ? "down" : "stable",
          waitTime: Math.floor(Math.random() * 15) + 30,
        },
        {
          direction: "East Bound",
          level: Math.floor(Math.random() * 30) + 60,
          trend: Math.random() > 0.5 ? "up" : "stable",
          waitTime: Math.floor(Math.random() * 25) + 50,
        },
        {
          direction: "West Bound",
          level: Math.floor(Math.random() * 30) + 20,
          trend: Math.random() > 0.5 ? "stable" : "down",
          waitTime: Math.floor(Math.random() * 10) + 20,
        },
      ]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 md:p-6">
      {/* Header with Navigation */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
              <Radio className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-cyan-400">Intersection Monitor</h1>
              <p className="text-sm text-zinc-400">Intersection #A42-7 • Main St & Broadway</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => navigate("/city-map")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Map className="w-5 h-5" />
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

            <motion.button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Analytics</span>
            </motion.button>

            <div className="px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700 text-sm text-zinc-400">
              <span className="text-cyan-400 font-medium">{username}</span>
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
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">40.7128°N, 74.0060°W</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">
              {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <MetricCard
              title="Total Vehicles"
              value={totalVehicles}
              icon={Car}
              trend="up"
              color="cyan"
            />
            <MetricCard
              title="Avg Wait Time"
              value={`${avgWaitTime}s`}
              icon={Clock}
              trend="down"
              color="green"
            />
            <MetricCard
              title="Signal Efficiency"
              value={`${signalEfficiency}%`}
              icon={BarChart3}
              trend="up"
              color="purple"
            />
            <MetricCard
              title="Active Lanes"
              value={4}
              icon={Activity}
              trend="neutral"
              color="yellow"
            />
          </div>

          <AIStatusPanel {...aiStatus} />
        </div>

        {/* Center Column - Intersection Map */}
        <div className="space-y-6">
          <div className="p-6 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4 text-center">
              Live Intersection View
            </h3>
            <IntersectionMap signals={signals} vehicleCounts={vehicleCounts} waitTimes={waitTimes} densities={densities} />
          </div>

          <CongestionPanel data={congestionData} />
        </div>

        {/* Right Column - Charts */}
        <div className="space-y-6">
          <TrafficDensityChart data={trafficDensityData} />
          <PredictionChart data={predictionData} />

          <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <h3 className="text-sm font-semibold text-cyan-400 mb-3">System Information</h3>
            <div className="space-y-2 text-xs text-zinc-400">
              <div className="flex justify-between">
                <span>Model Version:</span>
                <span className="text-cyan-400">AI-TCS v3.2.1</span>
              </div>
              <div className="flex justify-between">
                <span>Uptime:</span>
                <span className="text-cyan-400">47d 12h 34m</span>
              </div>
              <div className="flex justify-between">
                <span>Last Maintenance:</span>
                <span className="text-cyan-400">2 days ago</span>
              </div>
              <div className="flex justify-between">
                <span>Network Status:</span>
                <span className="text-green-400">Optimal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}