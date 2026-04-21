import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import StatsBar from "@/components/StatsBar";
import DataIngestionHub from "@/components/DataIngestionHub";
import PipelineVisualizer from "@/components/PipelineVisualizer";
import InfrastructureMonitor from "@/components/InfrastructureMonitor";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const Index = () => {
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
            Command Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time data intelligence overview
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {/* Stats row */}
          <motion.div variants={slideUp}>
            <StatsBar />
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Data Ingestion - Left column */}
            <motion.div variants={slideUp} className="lg:col-span-4">
              <DataIngestionHub />
            </motion.div>

            {/* Pipeline - Right wide column */}
            <motion.div variants={slideUp} className="lg:col-span-8">
              <PipelineVisualizer />
            </motion.div>
          </div>

          {/* Infrastructure monitor - full width */}
          <motion.div variants={slideUp}>
            <InfrastructureMonitor />
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Index;
