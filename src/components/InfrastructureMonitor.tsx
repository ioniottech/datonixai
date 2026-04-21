import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const WaveformBar = ({ delay }: { delay: number }) => (
  <motion.div
    className="w-1 rounded-full gradient-bg"
    animate={{ scaleY: [0.3, 1, 0.3] }}
    transition={{ duration: 1.2, repeat: Infinity, delay, ease: "easeInOut" }}
    style={{ height: 32, transformOrigin: "bottom" }}
  />
);

const GpuGauge = ({ value }: { value: number }) => {
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-28 h-28">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(165,20%,14%)" strokeWidth="6" />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 ${4 + value / 10}px rgba(153,41,234,${0.3 + value / 200}))`,
          }}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(272,82%,55%)" />
            <stop offset="100%" stopColor="hsl(316,100%,69%)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold font-display gradient-text">{value}%</span>
        <span className="text-[9px] text-muted-foreground tracking-wider">GPU LOAD</span>
      </div>
    </div>
  );
};

const HealthPip = ({ label, healthy }: { label: string; healthy: boolean }) => (
  <div className="flex items-center gap-2">
    <motion.div
      className={`w-2 h-2 rounded-full ${healthy ? "bg-emerald-400" : "bg-destructive"}`}
      animate={healthy ? {} : { opacity: [1, 0.3, 0.8, 0.4, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);

const InfrastructureMonitor = () => {
  const [gpuLoad, setGpuLoad] = useState(72);

  useEffect(() => {
    const interval = setInterval(() => {
      setGpuLoad((prev) => Math.min(95, Math.max(60, prev + (Math.random() - 0.45) * 5)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-2xl p-6 h-full neon-glow-pink relative">
      <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-1">
        INFRASTRUCTURE MONITOR
      </h3>
      <p className="text-xs text-muted-foreground mb-5">Real-time system health</p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Waveform */}
        <div className="flex-1">
          <p className="text-[10px] text-muted-foreground tracking-wider mb-3">DATA THROUGHPUT</p>
          <div className="flex items-end gap-1 h-10">
            {Array.from({ length: 24 }).map((_, i) => (
              <WaveformBar key={i} delay={i * 0.08} />
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[10px] text-muted-foreground">0s</span>
            <span className="text-[10px] text-muted-foreground">60s</span>
          </div>
        </div>

        {/* GPU Gauge */}
        <div className="flex flex-col items-center">
          <GpuGauge value={Math.round(gpuLoad)} />
        </div>
      </div>

      {/* Health pips */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <HealthPip label="Node A" healthy />
        <HealthPip label="Node B" healthy />
        <HealthPip label="Node C" healthy={false} />
        <HealthPip label="Node D" healthy />
      </div>
    </div>
  );
};

export default InfrastructureMonitor;
