import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, ArrowUp } from "lucide-react";

const lineData = [
  { time: "00:00", queries: 240, processed: 420 },
  { time: "04:00", queries: 300, processed: 500 },
  { time: "08:00", queries: 200, processed: 380 },
  { time: "12:00", queries: 500, processed: 780 },
  { time: "16:00", queries: 420, processed: 650 },
  { time: "20:00", queries: 380, processed: 550 },
  { time: "24:00", queries: 600, processed: 890 }
];

const pieData = [
  { name: "Completed", value: 65 },
  { name: "Processing", value: 25 },
  { name: "Pending", value: 10 }
];

const COLORS = ["hsl(272,82%,55%)", "hsl(316,100%,69%)", "hsl(165,30%,12%)"];

const barData = [
  { category: "API Calls", count: 4200, success: 4100 },
  { category: "DB Queries", count: 3800, success: 3700 },
  { category: "Cache Hits", count: 2500, success: 2500 },
  { category: "Network Ops", count: 1800, success: 1650 }
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const Analytics = () => {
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
            Analytics Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Detailed performance metrics and trends
          </p>
        </motion.div>

        {/* Metrics Cards */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {/* Top Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Total Queries", value: "2.4M", change: "+24.5%" },
              { label: "Avg Response Time", value: "142ms", change: "-12.3%" },
              { label: "Success Rate", value: "99.87%", change: "+0.03%" }
            ].map((metric, i) => (
              <motion.div key={metric.label} variants={slideUp} className="glass rounded-xl p-4 neon-glow-purple hover:neon-glow-mixed transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase">{metric.label}</p>
                    <p className="text-2xl font-bold mt-2 font-display">{metric.value}</p>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-400">
                    <ArrowUp className="w-4 h-4" />
                    <span className="text-xs">{metric.change}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Line Chart */}
            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-purple">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
                QUERY TRENDS
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                  <XAxis dataKey="time" stroke="hsl(165,10%,50%)" />
                  <YAxis stroke="hsl(165,10%,50%)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                    labelStyle={{ color: "hsl(180,10%,90%)" }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="queries" stroke="hsl(272,82%,55%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="processed" stroke="hsl(316,100%,69%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Pie Chart */}
            <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-pink">
              <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
                JOB STATUS
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                    labelStyle={{ color: "hsl(180,10%,90%)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Bar Chart - Full Width */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-mixed">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              OPERATION SUCCESS RATE
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(165,20%,14%)" />
                <XAxis dataKey="category" stroke="hsl(165,10%,50%)" />
                <YAxis stroke="hsl(165,10%,50%)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(165,60%,6%)", border: "1px solid hsl(165,20%,14%)" }}
                  labelStyle={{ color: "hsl(180,10%,90%)" }}
                />
                <Legend />
                <Bar dataKey="count" fill="hsl(272,82%,55%)" />
                <Bar dataKey="success" fill="hsl(316,100%,69%)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Analytics;
