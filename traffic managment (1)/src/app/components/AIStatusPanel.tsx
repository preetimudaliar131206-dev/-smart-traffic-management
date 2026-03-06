import { motion } from "motion/react";
import { Brain, Activity, CheckCircle, AlertCircle } from "lucide-react";

interface AIStatusPanelProps {
  status: "optimal" | "processing" | "warning";
  mode: string;
  lastDecision: string;
  confidence: number;
}

export function AIStatusPanel({ status, mode, lastDecision, confidence }: AIStatusPanelProps) {
  const statusConfig = {
    optimal: { color: "text-green-400", bg: "bg-green-500/10", icon: CheckCircle },
    processing: { color: "text-cyan-400", bg: "bg-cyan-500/10", icon: Activity },
    warning: { color: "text-yellow-400", bg: "bg-yellow-500/10", icon: AlertCircle },
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className="p-4 rounded-lg border border-cyan-500/30 bg-zinc-900/50 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${config.bg}`}>
          <Brain className={`w-6 h-6 ${config.color}`} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-cyan-400">AI Decision Engine</h3>
          <p className="text-xs text-zinc-400">Neural Traffic Optimizer v3.2</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
          <span className="text-sm text-zinc-400">Status</span>
          <div className="flex items-center gap-2">
            <StatusIcon className={`w-4 h-4 ${config.color}`} />
            <span className={`text-sm font-semibold ${config.color} uppercase`}>
              {status}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
          <span className="text-sm text-zinc-400">Operation Mode</span>
          <span className="text-sm font-semibold text-cyan-400">{mode}</span>
        </div>

        <div className="p-3 rounded bg-zinc-800/50">
          <span className="text-sm text-zinc-400">Last Decision</span>
          <p className="text-sm font-semibold text-cyan-400 mt-1">{lastDecision}</p>
        </div>

        <div className="p-3 rounded bg-zinc-800/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">Confidence Level</span>
            <span className="text-sm font-bold text-cyan-400">{confidence}%</span>
          </div>
          <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 to-green-500"
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 p-2 rounded bg-green-500/10 border border-green-500/30">
          <motion.div
            className="w-2 h-2 rounded-full bg-green-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-green-400">AI Learning Active</span>
        </div>
      </div>
    </div>
  );
}
