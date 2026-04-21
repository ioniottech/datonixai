import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import { HomeIcon, ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4">
      <StarfieldBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10 relative"
      >
        {/* 404 Number */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="relative h-32 flex items-center justify-center">
            <motion.h1
              className="font-display text-8xl lg:text-[180px] font-bold gradient-text"
              animate={{
                scale: [1, 1.02, 1],
                textShadow: [
                  "0 0 8px rgba(153,41,234,0.3)",
                  "0 0 20px rgba(153,41,234,0.5)",
                  "0 0 8px rgba(153,41,234,0.3)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              404
            </motion.h1>
            <motion.div
              className="absolute -right-8 lg:-right-20 top-0 w-16 h-16 lg:w-24 lg:h-24 rounded-full gradient-bg"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Error Title */}
        <motion.div variants={itemVariants} className="mb-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
            Oops! Page Not Found
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            The page you're looking for has drifted off into the digital void. Let's get you back on track.
          </p>
        </motion.div>

        {/* Path Display */}
        <motion.div
          variants={itemVariants}
          className="glass rounded-xl p-4 inline-block mb-8 max-w-md"
        >
          <p className="text-xs text-muted-foreground mb-1">Request Path</p>
          <p className="font-mono text-sm text-primary break-all">{location.pathname}</p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-6 py-3 rounded-lg gradient-bg text-primary-foreground font-medium hover:shadow-lg transition-shadow neon-glow-purple"
          >
            <HomeIcon className="w-4 h-4" />
            Return to Dashboard
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="px-6 py-3 rounded-lg glass text-foreground font-medium hover:neon-glow-purple transition-all"
          >
            Go Back
          </motion.button>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute -left-10 -top-10 w-20 h-20 rounded-full border-2 border-primary/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full border-2 border-secondary/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
    </div>
  );
};

export default NotFound;
