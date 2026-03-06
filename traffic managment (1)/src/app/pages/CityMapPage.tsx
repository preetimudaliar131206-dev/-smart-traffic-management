import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { Map, LogOut, LayoutDashboard, Radio, MapPin, Navigation, ZoomIn, ZoomOut, Layers, Camera } from "lucide-react";
import { motion } from "motion/react";

interface Road {
  id: string;
  name: string;
  start: { x: number; y: number };
  end: { x: number; y: number };
  congestion: number;
  direction: "horizontal" | "vertical";
  lanes: number;
}

interface Intersection {
  id: string;
  x: number;
  y: number;
  name: string;
  signal: "red" | "yellow" | "green";
  vehicles: number;
}

interface Vehicle {
  id: string;
  x: number;
  y: number;
  roadId: string;
  speed: number;
  type: "car" | "bus" | "truck";
}

export function CityMapPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Admin";
  const [zoom, setZoom] = useState(1);
  const [selectedRoad, setSelectedRoad] = useState<string | null>(null);

  const [roads, setRoads] = useState<Road[]>([
    // Horizontal roads
    { id: "r1", name: "Main Street", start: { x: 50, y: 150 }, end: { x: 750, y: 150 }, congestion: 65, direction: "horizontal", lanes: 4 },
    { id: "r2", name: "Broadway Ave", start: { x: 50, y: 300 }, end: { x: 750, y: 300 }, congestion: 42, direction: "horizontal", lanes: 3 },
    { id: "r3", name: "Park Boulevard", start: { x: 50, y: 450 }, end: { x: 750, y: 450 }, congestion: 78, direction: "horizontal", lanes: 4 },
    
    // Vertical roads
    { id: "r4", name: "1st Avenue", start: { x: 200, y: 50 }, end: { x: 200, y: 550 }, congestion: 55, direction: "vertical", lanes: 3 },
    { id: "r5", name: "Central Parkway", start: { x: 400, y: 50 }, end: { x: 400, y: 550 }, congestion: 35, direction: "vertical", lanes: 4 },
    { id: "r6", name: "Riverside Drive", start: { x: 600, y: 50 }, end: { x: 600, y: 550 }, congestion: 88, direction: "vertical", lanes: 3 },
  ]);

  const [intersections, setIntersections] = useState<Intersection[]>([
    { id: "i1", x: 200, y: 150, name: "Main & 1st", signal: "green", vehicles: 42 },
    { id: "i2", x: 400, y: 150, name: "Main & Central", signal: "red", vehicles: 35 },
    { id: "i3", x: 600, y: 150, name: "Main & Riverside", signal: "yellow", vehicles: 51 },
    
    { id: "i4", x: 200, y: 300, name: "Broadway & 1st", signal: "red", vehicles: 28 },
    { id: "i5", x: 400, y: 300, name: "Broadway & Central", signal: "green", vehicles: 38 },
    { id: "i6", x: 600, y: 300, name: "Broadway & Riverside", signal: "red", vehicles: 45 },
    
    { id: "i7", x: 200, y: 450, name: "Park & 1st", signal: "yellow", vehicles: 55 },
    { id: "i8", x: 400, y: 450, name: "Park & Central", signal: "red", vehicles: 32 },
    { id: "i9", x: 600, y: 450, name: "Park & Riverside", signal: "green", vehicles: 48 },
  ]);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/");
  };

  const getCongestionColor = (level: number) => {
    if (level < 30) return "#22c55e";
    if (level < 60) return "#eab308";
    if (level < 80) return "#f97316";
    return "#ef4444";
  };

  const getSignalColor = (signal: "red" | "yellow" | "green") => {
    switch (signal) {
      case "red": return "#ef4444";
      case "yellow": return "#eab308";
      case "green": return "#22c55e";
    }
  };

  // Update traffic signals
  useEffect(() => {
    const interval = setInterval(() => {
      setIntersections(prev => prev.map(intersection => {
        const signals: Array<"red" | "yellow" | "green"> = ["red", "yellow", "green"];
        const currentIndex = signals.indexOf(intersection.signal);
        const nextSignal = signals[(currentIndex + 1) % signals.length];
        
        return {
          ...intersection,
          signal: Math.random() > 0.7 ? nextSignal : intersection.signal,
          vehicles: Math.floor(Math.random() * 30) + 25,
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Update road congestion
  useEffect(() => {
    const interval = setInterval(() => {
      setRoads(prev => prev.map(road => ({
        ...road,
        congestion: Math.max(20, Math.min(95, road.congestion + (Math.random() - 0.5) * 10)),
      })));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Generate and animate vehicles
  useEffect(() => {
    const generateVehicles = () => {
      const newVehicles: Vehicle[] = [];
      const types: Array<"car" | "bus" | "truck"> = ["car", "car", "car", "bus", "truck"];
      
      roads.forEach(road => {
        const vehicleCount = Math.floor((road.congestion / 100) * 8);
        for (let i = 0; i < vehicleCount; i++) {
          if (road.direction === "horizontal") {
            newVehicles.push({
              id: `${road.id}-v${i}`,
              x: road.start.x + (Math.random() * (road.end.x - road.start.x)),
              y: road.start.y + (Math.random() > 0.5 ? -8 : 8),
              roadId: road.id,
              speed: Math.random() * 2 + 1,
              type: types[Math.floor(Math.random() * types.length)],
            });
          } else {
            newVehicles.push({
              id: `${road.id}-v${i}`,
              x: road.start.x + (Math.random() > 0.5 ? -8 : 8),
              y: road.start.y + (Math.random() * (road.end.y - road.start.y)),
              roadId: road.id,
              speed: Math.random() * 2 + 1,
              type: types[Math.floor(Math.random() * types.length)],
            });
          }
        }
      });
      
      setVehicles(newVehicles);
    };

    generateVehicles();
    const interval = setInterval(generateVehicles, 5000);
    return () => clearInterval(interval);
  }, [roads]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/30">
              <Map className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-green-400">City Traffic Map</h1>
              <p className="text-sm text-zinc-400">Real-time Road Network Monitoring</p>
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
              <span className="text-green-400 font-medium">{username}</span>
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
            <span className="text-sm text-zinc-400">Live Traffic Data</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-green-400" />
            <span className="text-sm text-zinc-400">Downtown District</span>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-green-400" />
            <span className="text-sm text-zinc-400">9 Intersections • 6 Major Roads</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-3">
          <div className="p-6 rounded-lg border border-green-500/30 bg-zinc-900/50 backdrop-blur-sm">
            {/* Map Controls */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-green-400">Live City Map</h3>
              
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
                  className="p-2 rounded-lg bg-zinc-800/50 border border-zinc-700 text-zinc-400 hover:text-green-400 hover:border-green-500/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ZoomIn className="w-4 h-4" />
                </motion.button>
                
                <motion.button
                  onClick={() => setZoom(Math.max(0.7, zoom - 0.1))}
                  className="p-2 rounded-lg bg-zinc-800/50 border border-zinc-700 text-zinc-400 hover:text-green-400 hover:border-green-500/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ZoomOut className="w-4 h-4" />
                </motion.button>

                <div className="px-3 py-1.5 rounded-lg bg-zinc-800/50 border border-zinc-700 text-xs text-zinc-400">
                  {Math.round(zoom * 100)}%
                </div>
              </div>
            </div>

            {/* SVG Map */}
            <div className="bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden">
              <svg 
                width="100%" 
                height="600" 
                viewBox="0 0 800 600"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
                className="transition-transform duration-300"
              >
                {/* Background Grid */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1f2937" strokeWidth="0.5"/>
                  </pattern>
                  
                  {/* Glow effects for roads */}
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <rect width="800" height="600" fill="#09090b" />
                <rect width="800" height="600" fill="url(#grid)" />

                {/* Roads */}
                {roads.map(road => (
                  <g key={road.id}>
                    {/* Road base */}
                    <line
                      x1={road.start.x}
                      y1={road.start.y}
                      x2={road.end.x}
                      y2={road.end.y}
                      stroke="#27272a"
                      strokeWidth={road.lanes * 5}
                      strokeLinecap="round"
                    />
                    
                    {/* Traffic flow overlay */}
                    <motion.line
                      x1={road.start.x}
                      y1={road.start.y}
                      x2={road.end.x}
                      y2={road.end.y}
                      stroke={getCongestionColor(road.congestion)}
                      strokeWidth={road.lanes * 3}
                      strokeLinecap="round"
                      opacity={0.6}
                      filter="url(#glow)"
                      animate={{
                        opacity: [0.4, 0.7, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      onClick={() => setSelectedRoad(road.id)}
                      className="cursor-pointer"
                    />

                    {/* Lane dividers */}
                    {road.direction === "horizontal" ? (
                      <line
                        x1={road.start.x}
                        y1={road.start.y}
                        x2={road.end.x}
                        y2={road.end.y}
                        stroke="#52525b"
                        strokeWidth="1"
                        strokeDasharray="10 10"
                      />
                    ) : (
                      <line
                        x1={road.start.x}
                        y1={road.start.y}
                        x2={road.end.x}
                        y2={road.end.y}
                        stroke="#52525b"
                        strokeWidth="1"
                        strokeDasharray="10 10"
                      />
                    )}
                  </g>
                ))}

                {/* Vehicles */}
                {vehicles.map(vehicle => (
                  <motion.g
                    key={vehicle.id}
                    animate={{
                      x: [0, vehicle.speed * 5],
                      y: [0, vehicle.speed * 5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <circle
                      cx={vehicle.x}
                      cy={vehicle.y}
                      r={vehicle.type === "truck" ? 4 : vehicle.type === "bus" ? 5 : 3}
                      fill={vehicle.type === "truck" ? "#f97316" : vehicle.type === "bus" ? "#eab308" : "#06b6d4"}
                      opacity={0.8}
                    />
                  </motion.g>
                ))}

                {/* Intersections */}
                {intersections.map(intersection => (
                  <g key={intersection.id}>
                    {/* Intersection background */}
                    <rect
                      x={intersection.x - 15}
                      y={intersection.y - 15}
                      width="30"
                      height="30"
                      fill="#18181b"
                      stroke="#3f3f46"
                      strokeWidth="2"
                      rx="4"
                    />
                    
                    {/* Traffic signal */}
                    <motion.circle
                      cx={intersection.x}
                      cy={intersection.y}
                      r="8"
                      fill={getSignalColor(intersection.signal)}
                      animate={{
                        opacity: [0.6, 1, 0.6],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                    
                    {/* Intersection glow */}
                    <circle
                      cx={intersection.x}
                      cy={intersection.y}
                      r="12"
                      fill="none"
                      stroke={getSignalColor(intersection.signal)}
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  </g>
                ))}

                {/* Road Labels */}
                {roads.map(road => {
                  const midX = (road.start.x + road.end.x) / 2;
                  const midY = (road.start.y + road.end.y) / 2;
                  return (
                    <text
                      key={`label-${road.id}`}
                      x={midX}
                      y={road.direction === "horizontal" ? midY - 25 : midY}
                      fill="#71717a"
                      fontSize="10"
                      textAnchor="middle"
                      className="pointer-events-none"
                    >
                      {road.name}
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-zinc-400">Light Traffic</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-zinc-400">Moderate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-zinc-400">Heavy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-zinc-400">Critical</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyan-500" />
                  <span className="text-zinc-400">Cars</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-zinc-400">Buses</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-zinc-400">Trucks</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Road Status */}
        <div className="space-y-4">
          {/* Road Status Panel */}
          <div className="p-4 rounded-lg border border-green-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-green-400" />
              <h3 className="text-lg font-semibold text-green-400">Road Status</h3>
            </div>
            
            <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
              {roads.map(road => (
                <motion.div
                  key={road.id}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    selectedRoad === road.id 
                      ? 'border-green-500 bg-green-500/10' 
                      : 'border-zinc-700 bg-zinc-800/50 hover:border-green-500/50'
                  }`}
                  onClick={() => setSelectedRoad(road.id)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-zinc-200">{road.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      road.congestion < 30 ? 'bg-green-500/20 text-green-400' :
                      road.congestion < 60 ? 'bg-yellow-500/20 text-yellow-400' :
                      road.congestion < 80 ? 'bg-orange-500/20 text-orange-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {Math.round(road.congestion)}%
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span>{road.lanes} lanes</span>
                    <span className="capitalize">{road.direction}</span>
                  </div>
                  
                  <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full"
                      style={{ backgroundColor: getCongestionColor(road.congestion) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${road.congestion}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Intersection Status */}
          <div className="p-4 rounded-lg border border-green-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <h3 className="text-sm font-semibold text-green-400 mb-3">Active Intersections</h3>
            <div className="space-y-2">
              {intersections.slice(0, 5).map(intersection => (
                <div key={intersection.id} className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">{intersection.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500">{intersection.vehicles}</span>
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: getSignalColor(intersection.signal) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}