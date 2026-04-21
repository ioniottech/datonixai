import { motion } from "framer-motion";
import { TrendingUp, Clock, Zap, Shield } from "lucide-react";

const stats = [
  { icon: TrendingUp, label: "Data Processed", value: "847 TB", change: "+12.3%" },
  { icon: Clock, label: "Avg Latency", value: "23ms", change: "-8.1%" },
  { icon: Zap, label: "Active Pipelines", value: "142", change: "+5" },
  { icon: Shield, label: "Uptime", value: "99.97%", change: "+0.02%" },
];

const StatsBar = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
    {stats.map((stat, i) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 + i * 0.1 }}
        className="glass rounded-xl p-4 hover:neon-glow-purple transition-shadow"
      >
        <div className="flex items-center gap-2 mb-2">
          <stat.icon className="w-4 h-4 text-primary" />
          <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
            {stat.label}
          </span>
        </div>
        <p className="text-xl font-bold font-display text-foreground">{stat.value}</p>
        <p className="text-xs text-emerald-400 mt-1">{stat.change}</p>
      </motion.div>
    ))}
  </div>
);

export default StatsBar;
