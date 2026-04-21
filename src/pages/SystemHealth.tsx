import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Heart, AlertTriangle, CheckCircle, Zap, Database, Globe } from "lucide-react";
import { useState, useEffect } from "react";

const systemComponents = [
  { name: "API Server", status: "healthy", uptime: "99.95%", responseTime: "12ms", load: 45 },
  { name: "Database Cluster", status: "healthy", uptime: "99.99%", responseTime: "8ms", load: 32 },
  { name: "Cache Layer", status: "degraded", uptime: "98.5%", responseTime: "15ms", load: 72 },
  { name: "Message Queue", status: "healthy", uptime: "99.87%", responseTime: "5ms", load: 28 },
  { name: "File Storage", status: "healthy", uptime: "99.98%", responseTime: "25ms", load: 55 },
  { name: "ML Pipeline", status: "healthy", uptime: "99.65%", responseTime: "450ms", load: 68 }
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const HealthBar = ({ status, load }: { status: string; load: number }) => {
  const colors = {
    healthy: "bg-emerald-500",
    degraded: "bg-yellow-500",
    critical: "bg-destructive"
  };

  return (
    <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden">
      <motion.div
        className={`h-full ${colors[status as keyof typeof colors]}`}
        initial={{ width: 0 }}
        animate={{ width: `${load}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </div>
  );
};

const ComponentCard = ({ component }: { component: typeof systemComponents[0] }) => {
  const statusIcons = {
    healthy: <CheckCircle className="w-5 h-5 text-emerald-400" />,
    degraded: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
    critical: <AlertTriangle className="w-5 h-5 text-destructive" />
  };

  const statusBg = {
    healthy: "border-l-4 border-l-emerald-400 bg-emerald-500/10",
    degraded: "border-l-4 border-l-yellow-400 bg-yellow-500/10",
    critical: "border-l-4 border-l-destructive bg-destructive/10"
  };

  return (
    <motion.div
      variants={slideUp}
      className={`glass rounded-xl p-4 ${statusBg[component.status as keyof typeof statusBg]}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="pt-1">
            {statusIcons[component.status as keyof typeof statusIcons]}
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">{component.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{component.status}</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-primary"
        >
          <Zap className="w-4 h-4" />
        </motion.div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-xs text-muted-foreground">Load</span>
            <span className="text-xs font-medium text-foreground">{component.load}%</span>
          </div>
          <HealthBar status={component.status} load={component.load} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-muted-foreground">Uptime</p>
            <p className="font-medium text-emerald-400">{component.uptime}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Response Time</p>
            <p className="font-medium text-foreground">{component.responseTime}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SystemHealth = () => {
  const [overallHealth, setOverallHealth] = useState(97);
  const [avgUptime, setAvgUptime] = useState(99.71);

  useEffect(() => {
    const interval = setInterval(() => {
      setOverallHealth(prev => Math.max(85, prev + (Math.random() - 0.45) * 2));
      setAvgUptime(prev => Math.max(98, prev + (Math.random() - 0.48) * 0.5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const HealthCircle = ({ value, label }: { value: number; label: string }) => {
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (value / 100) * circumference;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center"
      >
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(165,20%,14%)" strokeWidth="6" />
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={value >= 90 ? "hsl(272,82%,55%)" : value >= 80 ? "hsl(316,100%,69%)" : "hsl(0,84%,60%)"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span className="text-2xl font-bold font-display" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              {Math.round(value)}%
            </motion.span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3">{label}</p>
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
            System Health Report
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Comprehensive system status and component health
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {/* Health Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-purple flex justify-center items-center">
              <HealthCircle value={overallHealth} label="Overall Health" />
            </motion.div>

            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-mixed">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
                HEALTH INDICATORS
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Average Uptime</span>
                    <span className="text-sm font-medium text-emerald-400">{avgUptime.toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full gradient-bg"
                      initial={{ width: 0 }}
                      animate={{ width: `${avgUptime}%` }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Components OK</span>
                    <span className="text-sm font-medium text-foreground">5/6</span>
                  </div>
                  <div className="text-xs text-muted-foreground">1 component degraded</div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-glass-border/30">
                  <Heart className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">System Status: <span className="text-emerald-400 font-medium">Operational</span></span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Component Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {systemComponents.map((component) => (
              <ComponentCard key={component.name} component={component} />
            ))}
          </motion.div>

          {/* System Topology */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-pink">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-6">
              SYSTEM ARCHITECTURE
            </h3>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              {[
                { icon: Globe, label: "Load Balancer", status: "active" },
                { icon: Database, label: "API Layer", status: "active" },
                { icon: Database, label: "Data Layer", status: "active" },
                { icon: Zap, label: "Cache", status: "degraded" }
              ].map((layer, i) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={`p-3 rounded-lg ${layer.status === "active" ? "bg-emerald-500/20" : "bg-yellow-500/20"}`}>
                    <layer.icon className={`w-6 h-6 ${layer.status === "active" ? "text-emerald-400" : "text-yellow-400"}`} />
                  </div>
                  <p className="text-xs font-medium text-foreground text-center w-20">{layer.label}</p>
                  <p className={`text-[10px] capitalize font-semibold ${layer.status === "active" ? "text-emerald-400" : "text-yellow-400"}`}>
                    {layer.status}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Service Dependencies */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              RECENT INCIDENTS
            </h3>
            <div className="space-y-3">
              {[
                { type: "resolved", title: "Cache Service Timeout", time: "2 hours ago", duration: "12 min" },
                { type: "resolved", title: "High Memory Usage", time: "8 hours ago", duration: "5 min" },
                { type: "ongoing", title: "Cache Layer Degradation", time: "1 hour ago", duration: "ongoing" }
              ].map((incident, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-between gap-3 p-3 rounded-lg border-l-4 ${
                    incident.type === "resolved"
                      ? "border-l-emerald-400 bg-emerald-500/10"
                      : "border-l-yellow-400 bg-yellow-500/10"
                  }`}
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{incident.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{incident.time} • Duration: {incident.duration}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${incident.type === "resolved" ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                    {incident.type.charAt(0).toUpperCase() + incident.type.slice(1)}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default SystemHealth;
