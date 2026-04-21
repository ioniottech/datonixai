import { motion, AnimatePresence } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { AlertCircle, CheckCircle, AlertTriangle, Zap, Clock } from "lucide-react";
import { useState, useEffect } from "react";

const initialAlerts = [
  { id: 1, type: "critical", title: "GPU Memory Spike", description: "GPU-0 memory usage exceeded 95%", time: "2 min ago", resolved: false },
  { id: 2, type: "warning", title: "High Latency Detected", description: "API response time > 500ms", time: "5 min ago", resolved: false },
  { id: 3, type: "info", title: "Pipeline Completed", description: "Data transformation pipeline executed successfully", time: "12 min ago", resolved: true },
  { id: 4, type: "critical", title: "Database Connection Lost", description: "Connection to PostgreSQL cluster timeout", time: "15 min ago", resolved: false },
  { id: 5, type: "warning", title: "Disk Space Warning", description: "Cache disk usage at 88%", time: "23 min ago", resolved: true },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const slideUp = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const AlertItem = ({ alert, onResolve }: { alert: typeof initialAlerts[0]; onResolve: (id: number) => void }) => {
  const iconMap = {
    critical: <AlertCircle className="w-5 h-5 text-destructive" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
    info: <CheckCircle className="w-5 h-5 text-emerald-400" />
  };

  const bgMap = {
    critical: "border-l-4 border-l-destructive bg-destructive/10",
    warning: "border-l-4 border-l-yellow-400 bg-yellow-400/10",
    info: "border-l-4 border-l-emerald-400 bg-emerald-400/10"
  };

  return (
    <motion.div
      variants={slideUp}
      className={`glass rounded-xl p-4 flex items-start gap-4 hover:neon-glow-purple transition-all ${bgMap[alert.type]} ${alert.resolved ? "opacity-60" : ""}`}
    >
      <div className="pt-1">
        <motion.div animate={!alert.resolved ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 2, repeat: Infinity }}>
          {iconMap[alert.type]}
        </motion.div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-foreground">{alert.title}</h4>
        <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          {alert.time}
        </div>
      </div>
      {!alert.resolved && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onResolve(alert.id)}
          className="px-3 py-1 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 text-xs font-medium transition-colors"
        >
          Resolve
        </motion.button>
      )}
      {alert.resolved && (
        <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium">
          Resolved
        </span>
      )}
    </motion.div>
  );
};

const Alerts = () => {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<"all" | "active" | "resolved">("active");

  const filteredAlerts = alerts.filter(a => {
    if (filter === "all") return true;
    if (filter === "active") return !a.resolved;
    return a.resolved;
  });

  const activeCount = alerts.filter(a => !a.resolved).length;
  const criticalCount = alerts.filter(a => !a.resolved && a.type === "critical").length;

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
            Real-time Alerts
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor system events and critical notifications
          </p>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          <div className="glass rounded-xl p-4 neon-glow-purple">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">Active Alerts</p>
                <p className="text-3xl font-bold font-display mt-2">{activeCount}</p>
              </div>
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                <Zap className="w-8 h-8 text-primary" />
              </motion.div>
            </div>
          </div>

          <div className="glass rounded-xl p-4 neon-glow-pink">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">Critical Issues</p>
                <p className="text-3xl font-bold font-display mt-2">{criticalCount}</p>
              </div>
              <motion.div animate={criticalCount > 0 ? { opacity: [1, 0.5, 1] } : {}} transition={{ duration: 1.5, repeat: Infinity }}>
                <AlertCircle className="w-8 h-8 text-destructive" />
              </motion.div>
            </div>
          </div>

          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">Resolved Today</p>
                <p className="text-3xl font-bold font-display mt-2">{alerts.filter(a => a.resolved).length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-emerald-400" />
            </div>
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-2 mb-6"
        >
          {["all", "active", "resolved"].map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f as "all" | "active" | "resolved")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? "bg-primary text-primary-foreground neon-glow-purple"
                  : "glass hover:neon-glow-purple"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Alerts List */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="space-y-3"
        >
          <AnimatePresence>
            {filteredAlerts.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onResolve={(id) => {
                  setAlerts(alerts.map(a => a.id === id ? { ...a, resolved: true } : a));
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredAlerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <p className="text-foreground font-semibold mb-2">All Clear!</p>
            <p className="text-muted-foreground">No {filter === "active" ? "active" : filter === "resolved" ? "resolved" : ""} alerts to display</p>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Alerts;
