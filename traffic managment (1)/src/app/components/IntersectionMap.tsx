import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrafficLight } from "./TrafficLight";
import { Vehicle } from "./Vehicle";
import { RoadLabel } from "./RoadLabel";

interface IntersectionMapProps {
  signals: {
    north: { state: "red" | "yellow" | "green"; countdown: number };
    south: { state: "red" | "yellow" | "green"; countdown: number };
    east: { state: "red" | "yellow" | "green"; countdown: number };
    west: { state: "red" | "yellow" | "green"; countdown: number };
  };
  vehicleCounts: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  waitTimes: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  densities: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
}

interface VehicleData {
  id: string;
  direction: "north" | "south" | "east" | "west";
  position: number;
  lane: 1 | 2;
}

export function IntersectionMap({ signals, vehicleCounts, waitTimes, densities }: IntersectionMapProps) {
  const [vehicles, setVehicles] = useState<VehicleData[]>([]);

  // Generate and animate vehicles
  useEffect(() => {
    const interval = setInterval(() => {
      // Update vehicle positions and remove those that completed
      setVehicles((prev) => {
        const updated = prev
          .map((v) => {
            const canMove = signals[v.direction].state === "green" || v.position < 30;
            const speed = canMove ? 2 : 0.3; // Slow down when signal is red
            return { ...v, position: v.position + speed };
          })
          .filter((v) => v.position < 100); // Remove vehicles that passed

        // Add new vehicles based on density
        const directions: Array<"north" | "south" | "east" | "west"> = ["north", "south", "east", "west"];
        directions.forEach((dir) => {
          const density = densities[dir];
          const shouldAdd = Math.random() * 100 < density / 10; // Higher density = more vehicles

          if (shouldAdd && updated.filter(v => v.direction === dir).length < 6) {
            updated.push({
              id: `${dir}-${Date.now()}-${Math.random()}`,
              direction: dir,
              position: 0,
              lane: Math.random() > 0.5 ? 1 : 2,
            });
          }
        });

        return updated;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [signals, densities]);

  return (
    <div className="relative w-full aspect-square max-w-[600px] mx-auto bg-zinc-900/50 rounded-xl border border-cyan-500/30 overflow-hidden shadow-2xl">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-cyan-500" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Horizontal Road (East-West) */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[35%] bg-gradient-to-b from-zinc-800 via-zinc-700 to-zinc-800 border-y border-zinc-600">
        {/* Road Markings */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2">
          <div className="w-full h-full border-t-2 border-dashed border-yellow-400/40" />
        </div>
        {/* Lane dividers */}
        <div className="absolute top-[25%] left-0 w-full h-px bg-zinc-600/30" />
        <div className="absolute top-[75%] left-0 w-full h-px bg-zinc-600/30" />
      </div>

      {/* Vertical Road (North-South) */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[35%] bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 border-x border-zinc-600">
        {/* Road Markings */}
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2">
          <div className="w-full h-full border-l-2 border-dashed border-yellow-400/40" />
        </div>
        {/* Lane dividers */}
        <div className="absolute left-[25%] top-0 h-full w-px bg-zinc-600/30" />
        <div className="absolute left-[75%] top-0 h-full w-px bg-zinc-600/30" />
      </div>

      {/* Center Intersection */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35%] h-[35%]">
        <div className="w-full h-full bg-zinc-700/30 border-2 border-cyan-500/20 backdrop-blur-sm">
          {/* Crosswalk markings */}
          <div className="absolute inset-2 border-2 border-dashed border-yellow-400/20 rounded-sm" />
        </div>
      </div>

      {/* Direction Arrows on Roads */}
      <DirectionArrow direction="north" />
      <DirectionArrow direction="south" />
      <DirectionArrow direction="east" />
      <DirectionArrow direction="west" />

      {/* Animated Vehicles */}
      <AnimatePresence>
        {vehicles.map((vehicle) => (
          <Vehicle
            key={vehicle.id}
            direction={vehicle.direction}
            position={vehicle.position}
            lane={vehicle.lane}
          />
        ))}
      </AnimatePresence>

      {/* Traffic Lights */}
      <TrafficLight state={signals.north.state} direction="north" countdown={signals.north.countdown} />
      <TrafficLight state={signals.south.state} direction="south" countdown={signals.south.countdown} />
      <TrafficLight state={signals.east.state} direction="east" countdown={signals.east.countdown} />
      <TrafficLight state={signals.west.state} direction="west" countdown={signals.west.countdown} />

      {/* Road Labels with Metrics */}
      <RoadLabel
        direction="north"
        vehicleCount={vehicleCounts.north}
        waitTime={waitTimes.north}
        density={densities.north}
      />
      <RoadLabel
        direction="south"
        vehicleCount={vehicleCounts.south}
        waitTime={waitTimes.south}
        density={densities.south}
      />
      <RoadLabel
        direction="east"
        vehicleCount={vehicleCounts.east}
        waitTime={waitTimes.east}
        density={densities.east}
      />
      <RoadLabel
        direction="west"
        vehicleCount={vehicleCounts.west}
        waitTime={waitTimes.west}
        density={densities.west}
      />

      {/* Corner Status Indicators */}
      <CornerIndicator position="top-4 left-4" label="ZONE A" />
      <CornerIndicator position="top-4 right-4" label="ZONE B" />
      <CornerIndicator position="bottom-4 left-4" label="ZONE C" />
      <CornerIndicator position="bottom-4 right-4" label="ZONE D" />
    </div>
  );
}

function DirectionArrow({ direction }: { direction: "north" | "south" | "east" | "west" }) {
  const getPosition = () => {
    switch (direction) {
      case "north":
        return "bottom-[60%] left-1/2 -translate-x-1/2";
      case "south":
        return "top-[60%] left-1/2 -translate-x-1/2";
      case "east":
        return "left-[60%] top-1/2 -translate-y-1/2";
      case "west":
        return "right-[60%] top-1/2 -translate-y-1/2";
    }
  };

  const getRotation = () => {
    switch (direction) {
      case "north":
        return "rotate-0";
      case "south":
        return "rotate-180";
      case "east":
        return "rotate-90";
      case "west":
        return "rotate-270";
    }
  };

  return (
    <motion.div
      className={`absolute ${getPosition()} ${getRotation()} opacity-30`}
      animate={{ opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="30" height="40" viewBox="0 0 30 40" fill="none">
        <path d="M15 0 L25 15 L18 15 L18 40 L12 40 L12 15 L5 15 Z" fill="#06b6d4" />
      </svg>
    </motion.div>
  );
}

function CornerIndicator({ position, label }: { position: string; label: string }) {
  return (
    <div className={`absolute ${position} z-30`}>
      <div className="flex items-center gap-1.5 bg-zinc-900/80 backdrop-blur-sm border border-cyan-500/30 rounded px-2 py-1">
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-cyan-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-[10px] font-mono font-semibold text-cyan-400">{label}</span>
      </div>
    </div>
  );
}
