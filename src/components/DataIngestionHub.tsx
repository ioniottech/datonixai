import { motion } from "framer-motion";
import { Database, Cloud, FileText, Globe, Plus } from "lucide-react";

const sources = [
  { icon: Database, label: "PostgreSQL", status: "connected", color: "text-primary" },
  { icon: Cloud, label: "AWS S3", status: "connected", color: "text-secondary" },
  { icon: FileText, label: "CSV Files", status: "idle", color: "text-muted-foreground" },
  { icon: Globe, label: "REST API", status: "syncing", color: "text-neon-pink" },
];

const DataIngestionHub = () => {
  return (
    <div className="glass rounded-2xl p-6 h-full neon-glow-purple relative overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display text-sm font-semibold text-foreground tracking-wider">
            DATA INGESTION HUB
          </h3>
          <p className="text-xs text-muted-foreground mt-1">4 sources connected</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center"
        >
          <Plus className="w-4 h-4 text-primary-foreground" />
        </motion.button>
      </div>

      <div className="space-y-3">
        {sources.map((source, i) => (
          <motion.div
            key={source.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-colors group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-muted/40 flex items-center justify-center">
              <source.icon className={`w-4 h-4 ${source.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{source.label}</p>
              <p className="text-xs text-muted-foreground capitalize">{source.status}</p>
            </div>
            {source.status === "syncing" && (
              <motion.div
                className="w-2 h-2 rounded-full bg-neon-pink"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
            {source.status === "connected" && (
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Drag-drop zone */}
      <motion.div
        className="mt-4 border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors hover:border-primary/50"
        style={{
          borderImage: "linear-gradient(135deg, hsl(272,82%,55%), hsl(316,100%,69%)) 1",
        }}
        whileHover={{ scale: 1.02 }}
      >
        <p className="text-xs text-muted-foreground">Drop files or connect a new source</p>
      </motion.div>

      {/* Pulse animation */}
      <motion.div
        className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full gradient-bg"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.6, 0, 0.6],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
};

export default DataIngestionHub;
