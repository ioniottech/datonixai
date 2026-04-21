import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Sparkles, CheckCircle, Loader2 } from "lucide-react";

const stages = [
  { id: "ingest", label: "Ingestion", status: "complete", metrics: "2.4 TB/hr" },
  { id: "clean", label: "Cleaning", status: "active", metrics: "1.8 TB/hr" },
  { id: "transform", label: "Transform", status: "active", metrics: "1.2 TB/hr" },
  { id: "analysis", label: "Analysis", status: "pending", metrics: "—" },
  { id: "output", label: "Output", status: "pending", metrics: "—" },
];

const PipelineVisualizer = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  return (
    <div className="glass rounded-2xl p-6 h-full neon-glow-mixed relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-sm font-semibold text-foreground tracking-wider">
          PIPELINE VISUALIZER
        </h3>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/30 border border-glass-border/30">
          <Cpu className="w-3 h-3 text-primary" />
          <span className="text-[10px] font-medium text-muted-foreground tracking-wide">
            NVIDIA RAPIDS & TensorRT
          </span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-6">Real-time data processing pipeline</p>

      {/* Pipeline flow */}
      <div className="relative overflow-x-auto pb-4">
        <div className="flex items-center gap-0 min-w-[500px]">
          {stages.map((stage, i) => (
            <div key={stage.id} className="flex items-center">
              <motion.button
                onClick={() => setSelectedNode(selectedNode === stage.id ? null : stage.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center gap-2 p-4 rounded-xl transition-all cursor-pointer min-w-[90px] ${
                  stage.status === "active"
                    ? "glass neon-glow-purple"
                    : stage.status === "complete"
                    ? "bg-muted/20"
                    : "bg-muted/10"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    stage.status === "complete"
                      ? "bg-emerald-500/20"
                      : stage.status === "active"
                      ? "gradient-bg"
                      : "bg-muted/30"
                  }`}
                >
                  {stage.status === "complete" ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                  ) : stage.status === "active" ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 className="w-5 h-5 text-primary-foreground" />
                    </motion.div>
                  ) : (
                    <Sparkles className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <span className="text-xs font-medium text-foreground">{stage.label}</span>
                <span className="text-[10px] text-muted-foreground">{stage.metrics}</span>

                {/* Animated ring for active */}
                {stage.status === "active" && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-primary/40"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.button>

              {/* Connector with particles */}
              {i < stages.length - 1 && (
                <div className="relative w-12 h-[2px] mx-1">
                  <div className="absolute inset-0 bg-muted/30 rounded-full" />
                  {(stage.status === "complete" || stage.status === "active") && (
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full gradient-bg"
                      animate={{ x: [0, 48, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeInOut",
                      }}
                      style={{ filter: "blur(1px)" }}
                    />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Expanded node detail */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mt-4 glass rounded-xl p-4 overflow-hidden"
          >
            <h4 className="font-display text-xs font-semibold text-primary mb-2 tracking-wider">
              LIVE PROCESSING — {stages.find((s) => s.id === selectedNode)?.label.toUpperCase()}
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-[10px] text-muted-foreground">Throughput</p>
                <p className="text-sm font-semibold text-foreground">2.4 TB/hr</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">GPU Utilization</p>
                <p className="text-sm font-semibold text-neon-pink">87%</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Records</p>
                <p className="text-sm font-semibold text-foreground">14.2M</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PipelineVisualizer;
