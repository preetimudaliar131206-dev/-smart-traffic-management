import { motion } from "motion/react";

interface VehicleProps {
  direction: "north" | "south" | "east" | "west";
  position: number; // 0 to 100 percentage along the road
  lane: 1 | 2; // which lane (closer or farther from center)
}

export function Vehicle({ direction, position, lane }: VehicleProps) {
  const getVehicleStyle = () => {
    const laneOffset = lane === 1 ? -8 : 8;
    
    switch (direction) {
      case "north":
        return {
          bottom: `${position}%`,
          left: `calc(50% + ${laneOffset}px)`,
          transform: "translateX(-50%) rotate(0deg)",
        };
      case "south":
        return {
          top: `${position}%`,
          left: `calc(50% - ${laneOffset}px)`,
          transform: "translateX(-50%) rotate(180deg)",
        };
      case "east":
        return {
          left: `${position}%`,
          top: `calc(50% - ${laneOffset}px)`,
          transform: "translateY(-50%) rotate(90deg)",
        };
      case "west":
        return {
          right: `${position}%`,
          top: `calc(50% + ${laneOffset}px)`,
          transform: "translateY(-50%) rotate(-90deg)",
        };
    }
  };

  return (
    <motion.div
      className="absolute w-5 h-8 pointer-events-none"
      style={getVehicleStyle()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <svg viewBox="0 0 20 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="16" height="24" rx="2" fill="#06b6d4" />
        <rect x="4" y="8" width="5" height="6" rx="1" fill="#0e7490" opacity="0.5" />
        <rect x="11" y="8" width="5" height="6" rx="1" fill="#0e7490" opacity="0.5" />
        <rect x="4" y="18" width="5" height="6" rx="1" fill="#0e7490" opacity="0.5" />
        <rect x="11" y="18" width="5" height="6" rx="1" fill="#0e7490" opacity="0.5" />
        <circle cx="6" cy="30" r="2" fill="#27272a" />
        <circle cx="14" cy="30" r="2" fill="#27272a" />
        <circle cx="6" cy="2" r="2" fill="#fbbf24" opacity="0.8" />
        <circle cx="14" cy="2" r="2" fill="#fbbf24" opacity="0.8" />
      </svg>
    </motion.div>
  );
}
