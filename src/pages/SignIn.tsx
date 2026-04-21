import { motion } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const SignIn = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const googleInitializedRef = useRef(false);
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  const handleGoogleCallback = useCallback((response: any) => {
    if (!response?.credential) {
      toast({ title: "Error", description: "Google sign-in failed" });
      return;
    }
    toast({ title: "Success", description: "Signed in with Google!" });
    navigate("/dashboard");
  }, [navigate]);

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId) return;

    const initializeGoogle = () => {
      if (!(window as any).google?.accounts?.id) return;
      try {
        (window as any).google.accounts.id.initialize({
          client_id: clientId,
          callback: handleGoogleCallback,
          ux_mode: "popup",
        });
        googleInitializedRef.current = true;
        if (googleButtonRef.current) {
          (window as any).google.accounts.id.renderButton(googleButtonRef.current, {
            type: "standard",
            theme: "outline",
            size: "large",
            width: "100%",
          });
        }
      } catch (e) {
        console.warn("Google accounts.id initialize error", e);
      }
    };

    if ((window as any).google?.accounts?.id) {
      initializeGoogle();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogle;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [handleGoogleCallback]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({ title: "Error", description: "Please fill in all fields" });
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast({ title: "Success", description: "Signed in successfully!" });
      navigate("/dashboard");
    } catch (error) {
      toast({ title: "Error", description: "Failed to sign in" });
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4">
      <StarfieldBackground />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="glass glass-strong p-8 rounded-lg border border-glass-border/50"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8 text-center">
           <img src="/Images/Logo.svg" alt="Logo" className="w-32 h-32 mx-auto" />
          </motion.div>

          {/* Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            animate="show"
            onSubmit={handleSignIn}
            className="space-y-5"
          >
            {/* Email Field */}
            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/50 border-glass-border/30 focus:border-primary focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/50"
              />
            </motion.div>

            {/* Password Field */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-background/50 border-glass-border/30 focus:border-primary focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/50 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Sign In Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold h-10 rounded-md neon-glow-mixed transition-all duration-300"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants} className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-glass-border/30"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background/40 px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </motion.div>

            {/* OAuth Buttons */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div ref={googleButtonRef} className="w-full" />
              {/* <Button
                type="button"
                variant="outline"
                className="w-full bg-background/50 border-glass-border/30 hover:bg-card/60 hover:border-glass-border/50 text-foreground"
              >
                Github
              </Button> */}
            </motion.div>
          </motion.form>

          {/* Sign Up Link */}
          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-primary hover:text-secondary font-semibold transition-colors duration-300"
              >
                Sign Up
              </button>
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 20px hsla(272, 82%, 55%, 0.1)",
              "0 0 40px hsla(272, 82%, 55%, 0.2)",
              "0 0 20px hsla(272, 82%, 55%, 0.1)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg -z-10"
        />
      </motion.div>
    </div>
  );
};

export default SignIn;
