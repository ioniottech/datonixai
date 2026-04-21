import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Zap, Clock, Cpu, HardDrive } from "lucide-react";
import { useState, useEffect } from "react";

const performanceData = [
  { time: "00:00", throughput: 340, latency: 12 },
  { time: "04:00", throughput: 420, latency: 14 },
  { time: "08:00", throughput: 380, latency: 18 },
  { time: "12:00", throughput: 550, latency: 16 },
  { time: "16:00", throughput: 480, latency: 15 },
  { time: "20:00", throughput: 520, latency: 13 },
  { time: "24:00", throughput: 600, latency: 11 }
];

const cpuData = [
  { time: "00:00", cpu: 24, memory: 18 },
  { time: "06:00", cpu: 42, memory: 35 },
  { time: "12:00", cpu: 65, memory: 52 },
  { time: "18:00", cpu: 58, memory: 48 },
  { time: "24:00", cpu: 35, memory: 28 }
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const AnimatedCounter = ({ value, label }: { value: number; label: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = value / 30;
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(Math.round(value));
        clearInterval(interval);
      } else {
        setDisplayValue(Math.round(current));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [value]);

  return (
    <div>
      <p className="text-2xl font-bold font-display">{displayValue}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
};

const Performance = () => {
  const [cpuUsage, setCpuUsage] = useState(45);
  const [memUsage, setMemUsage] = useState(38);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.random() * 40 + 30);
      setMemUsage(Math.random() * 35 + 25);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const PerformanceGauge = ({ value, label, color }: { value: number; label: string; color: string }) => {
    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (value / 100) * circumference;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center"
      >
        <div className="relative w-28 h-28">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(165,20%,14%)" strokeWidth="5" />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={color}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold font-display">{Math.round(value)}%</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{label}</p>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background relative">
      <StarfieldBackground />
      <DashboardSidebar />

      <main className="ml-[80px] p-4 lg:p-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="font-display text-2xl lg:text-3xl font-bold gradient-text">
            Performance Metrics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            System performance and resource utilization
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { icon: Zap, label: "Throughput", value: 1240, unit: "ops/sec", color: "neon-glow-purple" },
              { icon: Clock, label: "Avg Latency", value: 14, unit: "ms", color: "neon-glow-pink" },
              { icon: Cpu, label: "CPU Usage", value: 45, unit: "%", color: "neon-glow-mixed" },
              { icon: HardDrive, label: "Memory", value: 38, unit: "%", color: "neon-glow-purple" }
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                variants={slideUp}
                className={`glass rounded-xl p-4 ${kpi.color === "neon-glow-purple" ? "neon-glow-purple" : kpi.color === "neon-glow-pink" ? "neon-glow-pink" : "neon-glow-mixed"}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase">{kpi.label}</p>
                    <p className="text-2xl font-bold mt-2 font-display">{kpi.value}{kpi.unit}</p>
                  </div>
                  <kpi.icon className="w-5 h-5 text-primary" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Composed Chart */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-purple">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              THROUGHPUT & LATENCY
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                <XAxis dataKey="time" stroke="hsl(165,10%,50%)" />
                <YAxis stroke="hsl(165,10%,50%)" />
                <YAxis yAxisId={"right"} orientation="right" stroke="hsl(316,100%,69%)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                  labelStyle={{ color: "hsl(180,10%,90%)" }}
                />
                <Legend />
                <Bar dataKey="throughput" fill="hsl(272,82%,55%)" />
                <Line type="monotone" dataKey="latency" stroke="hsl(316,100%,69%)" strokeWidth={2} yAxisId="right" />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Resource Gauges */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-pink flex justify-center">
              <PerformanceGauge value={cpuUsage} label="CPU Usage" color="hsl(272,82%,55%)" />
            </motion.div>

            <motion.div variants={slideUp} className="glass rounded-2xl p-6 flex justify-center">
              <PerformanceGauge value={memUsage} label="Memory Usage" color="hsl(316,100%,69%)" />
            </motion.div>

            {/* Resource Distribution */}
            <motion.div variants={slideUp} className="glass rounded-2xl p-6">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
                TOP PROCESSES
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Data Pipeline", usage: 24 },
                  { name: "ML Training", usage: 18 },
                  { name: "Cache Service", usage: 12 }
                ].map((proc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-foreground">{proc.name}</span>
                      <span className="text-xs text-muted-foreground">{proc.usage}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full gradient-bg"
                        initial={{ width: 0 }}
                        animate={{ width: `${proc.usage}%` }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* CPU & Memory Trend */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-mixed">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              CPU & MEMORY TREND
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={cpuData}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(272,82%,55%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(272,82%,55%)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(316,100%,69%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(316,100%,69%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                <XAxis dataKey="time" stroke="hsl(165,10%,50%)" />
                <YAxis stroke="hsl(165,10%,50%)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                  labelStyle={{ color: "hsl(180,10%,90%)" }}
                />
                <Area type="monotone" dataKey="cpu" stroke="hsl(272,82%,55%)" fillOpacity={1} fill="url(#colorCpu)" />
                <Area type="monotone" dataKey="memory" stroke="hsl(316,100%,69%)" fillOpacity={1} fill="url(#colorMemory)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Performance;
