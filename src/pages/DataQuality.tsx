import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { CheckCircle2, AlertCircle, Zap } from "lucide-react";

const qualityData = [
  { metric: "Completeness", value: 94 },
  { metric: "Accuracy", value: 97 },
  { metric: "Consistency", value: 92 },
  { metric: "Validity", value: 96 },
  { metric: "Timeliness", value: 89 },
  { metric: "Uniqueness", value: 98 }
];

const anomalyData = [
  { x: 10, y: 24 },
  { x: 20, y: 13 },
  { x: 30, y: 28 },
  { x: 40, y: 39 },
  { x: 50, y: 15 },
  { x: 60, y: 44 },
  { x: 70, y: 14 },
  { x: 80, y: 58 },
  { x: 90, y: 20 },
  { x: 100, y: 39 }
];

const trendData = [
  { time: "1d ago", quality: 94, errors: 6 },
  { time: "2d ago", quality: 91, errors: 9 },
  { time: "3d ago", quality: 93, errors: 7 },
  { time: "4d ago", quality: 92, errors: 8 },
  { time: "5d ago", quality: 95, errors: 5 },
  { time: "Today", quality: 97, errors: 3 }
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const QualityMeter = ({ value, label }: { value: number; label: string }) => {
  const circumference = 2 * Math.PI * 35;
  const offset = circumference - (value / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center"
    >
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(165,20%,14%)" strokeWidth="4" />
          <motion.circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke={value >= 90 ? "hsl(272,82%,55%)" : "hsl(316,100%,69%)"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold font-display">{value}%</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-2 text-center w-20">{label}</p>
    </motion.div>
  );
};

const DataQuality = () => {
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
            Data Quality Monitor
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time data quality metrics and anomaly detection
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {/* Quality Metrics */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-purple">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-6">
              QUALITY DIMENSIONS
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={qualityData}>
                <PolarGrid stroke="hsl(165,20%,14%)" />
                <PolarAngleAxis dataKey="metric" stroke="hsl(165,10%,50%)" />
                <PolarRadiusAxis stroke="hsl(165,20%,14%)" />
                <Radar name="Quality Score" dataKey="value" stroke="hsl(272,82%,55%)" fill="hsl(272,82%,55%)" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Anomaly Detection */}
            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-pink">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
                ANOMALY DETECTION
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                  <XAxis dataKey="x" stroke="hsl(165,10%,50%)" />
                  <YAxis stroke="hsl(165,10%,50%)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                    labelStyle={{ color: "hsl(180,10%,90%)" }}
                  />
                  <Scatter name="Anomalies Detected" data={anomalyData} fill="hsl(316,100%,69%)" />
                </ScatterChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Quality Meters */}
            <motion.div variants={slideUp} className="glass rounded-2xl p-6">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-6">
                KEY METRICS
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <QualityMeter value={94} label="Completeness" />
                <QualityMeter value={97} label="Accuracy" />
                <QualityMeter value={92} label="Consistency" />
                <QualityMeter value={96} label="Validity" />
              </div>
            </motion.div>
          </div>

          {/* Trend Chart */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-mixed">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              QUALITY TREND
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(272,82%,55%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(272,82%,55%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                <XAxis dataKey="time" stroke="hsl(165,10%,50%)" />
                <YAxis stroke="hsl(165,10%,50%)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                  labelStyle={{ color: "hsl(180,10%,90%)" }}
                />
                <Area type="monotone" dataKey="quality" stroke="hsl(272,82%,55%)" fillOpacity={1} fill="url(#colorQuality)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Quality Issues */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              RECENT ISSUES
            </h3>
            <div className="space-y-3">
              {[
                { icon: CheckCircle2, label: "Null values detected", desc: "3 records in customer_email", color: "text-emerald-400" },
                { icon: AlertCircle, label: "Format mismatch", desc: "Phone numbers in wrong format", color: "text-yellow-400" },
                { icon: Zap, label: "Duplicate records", desc: "12 duplicate entries merged", color: "text-destructive" }
              ].map((issue, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/20"
                >
                  <issue.icon className={`w-5 h-5 ${issue.color}`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{issue.label}</p>
                    <p className="text-xs text-muted-foreground">{issue.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default DataQuality;
