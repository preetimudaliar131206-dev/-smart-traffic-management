import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { Camera, LogOut, Map, LayoutDashboard, Video, Cpu, Activity, Eye } from "lucide-react";
import { motion } from "motion/react";

interface Detection {
  id: string;
  type: "car" | "bus" | "truck" | "bike" | "pedestrian";
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
  speed: number;
}

interface DetectionStats {
  totalDetections: number;
  cars: number;
  buses: number;
  trucks: number;
  bikes: number;
  pedestrians: number;
  fps: number;
  processingTime: number;
}

const DETECTION_COLORS = {
  car: "#06b6d4",
  bus: "#eab308",
  truck: "#f97316",
  bike: "#22c55e",
  pedestrian: "#a855f7",
};

export function DetectionPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Admin";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  const [detections, setDetections] = useState<Detection[]>([]);
  const [stats, setStats] = useState<DetectionStats>({
    totalDetections: 0,
    cars: 0,
    buses: 0,
    trucks: 0,
    bikes: 0,
    pedestrians: 0,
    fps: 30,
    processingTime: 33,
  });

  const [modelInfo, setModelInfo] = useState({
    model: "YOLOv8n",
    resolution: "1280x720",
    confidence: 0.45,
    iou: 0.45,
    status: "Running",
  });

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/");
  };

  // Generate random detections
  const generateDetections = (): Detection[] => {
    const newDetections: Detection[] = [];
    const types: Array<"car" | "bus" | "truck" | "bike" | "pedestrian"> = [
      "car", "car", "car", "car", "bus", "truck", "bike", "pedestrian"
    ];
    
    const detectionCount = Math.floor(Math.random() * 8) + 5;
    
    for (let i = 0; i < detectionCount; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const baseWidth = type === "bus" ? 120 : type === "truck" ? 110 : type === "car" ? 90 : 60;
      const baseHeight = type === "pedestrian" ? 80 : type === "bike" ? 60 : 70;
      
      newDetections.push({
        id: `det-${Date.now()}-${i}`,
        type,
        x: Math.random() * 900 + 50,
        y: Math.random() * 400 + 50,
        width: baseWidth + Math.random() * 20,
        height: baseHeight + Math.random() * 15,
        confidence: 0.65 + Math.random() * 0.34,
        speed: Math.random() * 60 + 20,
      });
    }
    
    return newDetections;
  };

  // Update statistics based on detections
  const updateStats = (currentDetections: Detection[]) => {
    const newStats: DetectionStats = {
      totalDetections: currentDetections.length,
      cars: currentDetections.filter(d => d.type === "car").length,
      buses: currentDetections.filter(d => d.type === "bus").length,
      trucks: currentDetections.filter(d => d.type === "truck").length,
      bikes: currentDetections.filter(d => d.type === "bike").length,
      pedestrians: currentDetections.filter(d => d.type === "pedestrian").length,
      fps: 28 + Math.random() * 4,
      processingTime: 30 + Math.random() * 10,
    };
    
    setStats(newStats);
  };

  // Draw on canvas
  const drawFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background (simulated video feed)
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#18181b");
    gradient.addColorStop(0.5, "#27272a");
    gradient.addColorStop(1, "#18181b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid pattern (road markings)
    ctx.strokeStyle = "#3f3f46";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw road lanes
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.3);
    ctx.lineTo(canvas.width, canvas.height * 0.3);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.7);
    ctx.lineTo(canvas.width, canvas.height * 0.7);
    ctx.stroke();

    // Draw lane dividers (dashed lines)
    ctx.setLineDash([20, 15]);
    ctx.strokeStyle = "#a1a1aa";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.5);
    ctx.lineTo(canvas.width, canvas.height * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw detections
    detections.forEach((detection) => {
      const color = DETECTION_COLORS[detection.type];

      // Draw bounding box
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.strokeRect(detection.x, detection.y, detection.width, detection.height);

      // Draw corner markers
      const cornerLength = 15;
      ctx.lineWidth = 4;
      
      // Top-left
      ctx.beginPath();
      ctx.moveTo(detection.x, detection.y + cornerLength);
      ctx.lineTo(detection.x, detection.y);
      ctx.lineTo(detection.x + cornerLength, detection.y);
      ctx.stroke();

      // Top-right
      ctx.beginPath();
      ctx.moveTo(detection.x + detection.width - cornerLength, detection.y);
      ctx.lineTo(detection.x + detection.width, detection.y);
      ctx.lineTo(detection.x + detection.width, detection.y + cornerLength);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(detection.x, detection.y + detection.height - cornerLength);
      ctx.lineTo(detection.x, detection.y + detection.height);
      ctx.lineTo(detection.x + cornerLength, detection.y + detection.height);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(detection.x + detection.width - cornerLength, detection.y + detection.height);
      ctx.lineTo(detection.x + detection.width, detection.y + detection.height);
      ctx.lineTo(detection.x + detection.width, detection.y + detection.height - cornerLength);
      ctx.stroke();

      // Draw label background
      const label = `${detection.type.toUpperCase()} ${(detection.confidence * 100).toFixed(0)}%`;
      ctx.font = "bold 14px monospace";
      const textMetrics = ctx.measureText(label);
      const textWidth = textMetrics.width + 12;
      const textHeight = 24;

      ctx.fillStyle = color;
      ctx.fillRect(detection.x, detection.y - textHeight, textWidth, textHeight);

      // Draw label text
      ctx.fillStyle = "#000000";
      ctx.fillText(label, detection.x + 6, detection.y - 7);

      // Draw speed indicator
      ctx.font = "11px monospace";
      const speedLabel = `${detection.speed.toFixed(0)} km/h`;
      ctx.fillStyle = color + "CC";
      ctx.fillRect(detection.x, detection.y + detection.height, 70, 18);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(speedLabel, detection.x + 5, detection.y + detection.height + 13);

      // Draw confidence bar
      ctx.fillStyle = color + "66";
      ctx.fillRect(detection.x + detection.width - 5, detection.y, 5, detection.height);
      ctx.fillStyle = color;
      ctx.fillRect(
        detection.x + detection.width - 5,
        detection.y + detection.height * (1 - detection.confidence),
        5,
        detection.height * detection.confidence
      );
    });

    // Draw FPS and processing info overlay
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(10, 10, 250, 100);
    
    ctx.font = "12px monospace";
    ctx.fillStyle = "#06b6d4";
    ctx.fillText(`FPS: ${stats.fps.toFixed(1)}`, 20, 30);
    ctx.fillText(`Processing: ${stats.processingTime.toFixed(1)}ms`, 20, 50);
    ctx.fillText(`Detections: ${stats.totalDetections}`, 20, 70);
    ctx.fillText(`Model: ${modelInfo.model}`, 20, 90);

    // Draw detection count overlay
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(canvas.width - 160, 10, 150, 140);
    
    ctx.font = "bold 11px monospace";
    ctx.fillStyle = DETECTION_COLORS.car;
    ctx.fillText(`Cars: ${stats.cars}`, canvas.width - 150, 30);
    
    ctx.fillStyle = DETECTION_COLORS.bus;
    ctx.fillText(`Buses: ${stats.buses}`, canvas.width - 150, 50);
    
    ctx.fillStyle = DETECTION_COLORS.truck;
    ctx.fillText(`Trucks: ${stats.trucks}`, canvas.width - 150, 70);
    
    ctx.fillStyle = DETECTION_COLORS.bike;
    ctx.fillText(`Bikes: ${stats.bikes}`, canvas.width - 150, 90);
    
    ctx.fillStyle = DETECTION_COLORS.pedestrian;
    ctx.fillText(`Pedestrians: ${stats.pedestrians}`, canvas.width - 150, 110);

    ctx.fillStyle = "#ffffff";
    ctx.fillText(`Total: ${stats.totalDetections}`, canvas.width - 150, 135);
  };

  // Animation loop
  useEffect(() => {
    const animate = () => {
      drawFrame();
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [detections, stats]);

  // Update detections periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const newDetections = generateDetections();
      setDetections(newDetections);
      updateStats(newDetections);
    }, 2000);

    // Initial detections
    const initialDetections = generateDetections();
    setDetections(initialDetections);
    updateStats(initialDetections);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
              <Camera className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-cyan-400">YOLO Vehicle Detection</h1>
              <p className="text-sm text-zinc-400">Real-time Object Detection with OpenCV</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => navigate("/map")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Map className="w-5 h-5" />
              <span>Intersection</span>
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
            <span className="text-sm text-zinc-400">Detection Active</span>
          </div>
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">Camera Feed: Main St & Broadway</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">GPU Accelerated</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Feed with Detection */}
        <div className="lg:col-span-3">
          <div className="rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
            <div className="p-4 border-b border-cyan-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-cyan-400">Live Detection Feed</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm text-zinc-400">LIVE</span>
              </div>
            </div>

            <div className="relative">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-auto bg-black"
              />
            </div>

            {/* Detection Legend */}
            <div className="p-4 border-t border-cyan-500/30">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.car }} />
                    <span className="text-zinc-400">Cars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.bus }} />
                    <span className="text-zinc-400">Buses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.truck }} />
                    <span className="text-zinc-400">Trucks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.bike }} />
                    <span className="text-zinc-400">Bikes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.pedestrian }} />
                    <span className="text-zinc-400">Pedestrians</span>
                  </div>
                </div>

                <div className="text-zinc-500">
                  Resolution: {modelInfo.resolution} • Confidence: {modelInfo.confidence}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Stats and Model Info */}
        <div className="space-y-4">
          {/* Model Information */}
          <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-cyan-400">Model Info</h3>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Model:</span>
                <span className="text-cyan-400 font-mono">{modelInfo.model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Status:</span>
                <span className="text-green-400">{modelInfo.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Framework:</span>
                <span className="text-cyan-400 font-mono">OpenCV</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Input Size:</span>
                <span className="text-cyan-400 font-mono">{modelInfo.resolution}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Confidence:</span>
                <span className="text-cyan-400 font-mono">{modelInfo.confidence}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">IoU Threshold:</span>
                <span className="text-cyan-400 font-mono">{modelInfo.iou}</span>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-cyan-400">Performance</h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-400">FPS</span>
                  <span className="text-cyan-400 font-mono">{stats.fps.toFixed(1)}</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-cyan-500"
                    animate={{ width: `${(stats.fps / 30) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-400">Processing Time</span>
                  <span className="text-cyan-400 font-mono">{stats.processingTime.toFixed(1)}ms</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-purple-500"
                    animate={{ width: `${(stats.processingTime / 100) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Detection Statistics */}
          <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Detection Stats</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.car }} />
                  <span className="text-sm text-zinc-400">Cars</span>
                </div>
                <span className="text-lg font-bold text-cyan-400">{stats.cars}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.bus }} />
                  <span className="text-sm text-zinc-400">Buses</span>
                </div>
                <span className="text-lg font-bold text-yellow-400">{stats.buses}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.truck }} />
                  <span className="text-sm text-zinc-400">Trucks</span>
                </div>
                <span className="text-lg font-bold text-orange-400">{stats.trucks}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.bike }} />
                  <span className="text-sm text-zinc-400">Bikes</span>
                </div>
                <span className="text-lg font-bold text-green-400">{stats.bikes}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: DETECTION_COLORS.pedestrian }} />
                  <span className="text-sm text-zinc-400">Pedestrians</span>
                </div>
                <span className="text-lg font-bold text-purple-400">{stats.pedestrians}</span>
              </div>

              <div className="pt-3 border-t border-zinc-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-300">Total Detected</span>
                  <span className="text-2xl font-bold text-cyan-400">{stats.totalDetections}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
