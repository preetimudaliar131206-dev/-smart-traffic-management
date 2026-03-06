import { motion } from "motion/react";

interface TrafficLightProps {
  state: "red" | "yellow" | "green";
  direction: "north" | "south" | "east" | "west";
  countdown: number;
}

export function TrafficLight({ state, direction, countdown }: TrafficLightProps) {
  const getPosition = () => {
    switch (direction) {
      case "north":
        return "top-[15%] left-1/2 -translate-x-1/2";
      case "south":
        return "bottom-[15%] left-1/2 -translate-x-1/2";
      case "east":
        return "right-[15%] top-1/2 -translate-y-1/2";
      case "west":
        return "left-[15%] top-1/2 -translate-y-1/2";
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
        return "-rotate-90";
    }
  };

  return (
    <div className={`absolute ${getPosition()} z-20`}>
      <div className="flex flex-col items-center gap-2">
        {/* Traffic Light */}
        <div className={`flex gap-1.5 p-2 bg-zinc-900/90 rounded-lg border border-zinc-700 backdrop-blur-sm ${getRotation()}`}>
          <motion.div
            className={`w-4 h-4 rounded-full ${
              state === "red" ? "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,1)]" : "bg-red-950"
            }`}
            animate={{
              opacity: state === "red" ? 1 : 0.3,
              boxShadow: state === "red" ? "0 0 12px rgba(239,68,68,1)" : "none",
            }}
            transition={{
              duration: 0.3,
            }}
          />
          <motion.div
            className={`w-4 h-4 rounded-full ${
              state === "yellow" ? "bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,1)]" : "bg-yellow-950"
            }`}
            animate={{
              opacity: state === "yellow" ? 1 : 0.3,
              boxShadow: state === "yellow" ? "0 0 12px rgba(250,204,21,1)" : "none",
            }}
            transition={{
              duration: 0.3,
            }}
          />
          <motion.div
            className={`w-4 h-4 rounded-full ${
              state === "green" ? "bg-green-500 shadow-[0_0_12px_rgba(34,197,94,1)]" : "bg-green-950"
            }`}
            animate={{
              opacity: state === "green" ? 1 : 0.3,
              boxShadow: state === "green" ? "0 0 12px rgba(34,197,94,1)" : "none",
            }}
            transition={{
              duration: 0.3,
            }}
          />
        </div>
        
        {/* Countdown Timer */}
        <motion.div
          className={`text-xs font-mono font-bold px-2 py-1 rounded border backdrop-blur-sm ${
            state === "red"
              ? "bg-red-500/20 border-red-500/50 text-red-400"
              : state === "yellow"
              ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-400"
              : "bg-green-500/20 border-green-500/50 text-green-400"
          }`}
          animate={{
            scale: countdown <= 5 ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: 0.5,
            repeat: countdown <= 5 ? Infinity : 0,
          }}
        >
          {countdown}s
        </motion.div>
      </div>
    </div>
  );
}
