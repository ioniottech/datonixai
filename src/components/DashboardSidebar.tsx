import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  AlertCircle,
  CheckCircle,
  Zap,
  Heart,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { LogOut } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard", id: "dashboard" },
  { icon: BarChart3, label: "Analytics", path: "/analytics", id: "analytics" },
  { icon: AlertCircle, label: "Alerts", path: "/alerts", id: "alerts" },
  { icon: CheckCircle, label: "Data Quality", path: "/data-quality", id: "quality" },
  { icon: Zap, label: "Performance", path: "/performance", id: "performance" },
  { icon: Heart, label: "System Health", path: "/system-health", id: "health" },
  { icon: Settings, label: "Settings", path: "/settings", id: "settings" },
];

const DashboardSidebar = () => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: expanded ? 240 : 80 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed left-3 top-3 bottom-3 z-50 glass-strong rounded-2xl flex flex-col items-center py-6 neon-glow-purple overflow-hidden"
    >
      <div className="mb-8 flex items-center justify-center w-full px-3">
        <img src="/Images/Logo.svg" alt="Logo" className="w-24 h-24" />
        {/* <motion.div className="gradient-bg w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </motion.div> */}
        {/* <AnimatePresence>
          {expanded && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="ml-3 font-display text-sm font-bold gradient-text whitespace-nowrap"
            >
              DatonixAI
            </motion.span>
          )}
        </AnimatePresence> */}
      </div>

      <nav className="flex-1 flex flex-col gap-1 w-full px-2">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.path)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group w-full ${
              isActive(item.path)
                ? "glass neon-glow-purple"
                : "hover:bg-muted/30"
            }`}
          >
            <item.icon
              className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${
                isActive(item.path)
                  ? "text-primary drop-shadow-[0_0_8px_rgba(153,41,234,0.6)]"
                  : "text-muted-foreground group-hover:text-primary group-hover:drop-shadow-[0_0_6px_rgba(153,41,234,0.4)]"
              }`}
            />
            <AnimatePresence>
              {expanded && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`text-sm whitespace-nowrap ${
                    isActive(item.path) ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </nav>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-4 p-2 rounded-lg hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-colors"
      >
        {expanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      <button
        onClick={() => {
          localStorage.clear();
          sessionStorage.clear();
          navigate("/signin");
        }}
        className="mt-3 p-2 rounded-lg hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        {expanded && (
          <span className="text-sm whitespace-nowrap">Logout</span>
        )}
      </button>
    </motion.aside>
  );
};

export default DashboardSidebar;
