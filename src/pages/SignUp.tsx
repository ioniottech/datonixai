import { motion } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Check } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const googleInitializedRef = useRef(false);
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  const handleGoogleCallback = useCallback((response: any) => {
    if (!response?.credential) {
      toast({ title: "Error", description: "Google sign-up failed" });
      return;
    }
    toast({ title: "Success", description: "Signed up with Google!" });
    navigate("/dashboard");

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
  }, [navigate]);

  const passwordStrength = {
    length: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[!@#$%^&*]/.test(password),
  };

  const isPasswordValid = Object.values(passwordStrength).every(Boolean);
  const isFormValid =
    fullName &&
    email &&
    password &&
    confirmPassword === password &&
    isPasswordValid &&
    agreeTerms;

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid) {
      toast({ title: "Error", description: "Please fill in all fields correctly" });
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast({ title: "Success", description: "Account created successfully!" });
      navigate("/signin");
    } catch (error) {
      toast({ title: "Error", description: "Failed to create account" });
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const StrengthIndicator = ({ active }: { active: boolean }) => (
    <div
      className={`h-1 flex-1 rounded-full transition-colors ${
        active ? "bg-secondary" : "bg-muted/30"
      }`}
    />
  );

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
            onSubmit={handleSignUp}
            className="space-y-5"
          >
            {/* Full Name Field */}
            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="bg-background/50 border-glass-border/30 focus:border-primary focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/50"
              />
            </motion.div>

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
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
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

              {/* Password Strength Indicator */}
              {password && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2 mt-3 pt-3 border-t border-glass-border/30"
                >
                  <div className="flex gap-1">
                    <StrengthIndicator active={passwordStrength.length} />
                    <StrengthIndicator active={passwordStrength.hasUpperCase} />
                    <StrengthIndicator active={passwordStrength.hasLowerCase} />
                    <StrengthIndicator active={passwordStrength.hasNumber} />
                    <StrengthIndicator active={passwordStrength.hasSpecial} />
                  </div>
                  <div className="text-xs space-y-1">
                    <div
                      className={`flex items-center gap-2 ${
                        passwordStrength.length
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Check className="w-3 h-3" /> At least 8 characters
                    </div>
                    <div
                      className={`flex items-center gap-2 ${
                        passwordStrength.hasUpperCase
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Check className="w-3 h-3" /> Uppercase letter
                    </div>
                    <div
                      className={`flex items-center gap-2 ${
                        passwordStrength.hasLowerCase
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Check className="w-3 h-3" /> Lowercase letter
                    </div>
                    <div
                      className={`flex items-center gap-2 ${
                        passwordStrength.hasNumber
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Check className="w-3 h-3" /> Number
                    </div>
                    <div
                      className={`flex items-center gap-2 ${
                        passwordStrength.hasSpecial
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Check className="w-3 h-3" /> Special character (!@#$%^&*)
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Confirm Password Field */}
            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`bg-background/50 border-glass-border/30 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/50 pr-10 ${
                    confirmPassword &&
                    (confirmPassword === password
                      ? "focus:border-secondary border-secondary/50"
                      : "focus:border-destructive border-destructive/50")
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Terms Checkbox */}
            <motion.div variants={itemVariants} className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={agreeTerms}
                onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                className="mt-1"
              />
              <Label
                htmlFor="terms"
                className="text-xs text-muted-foreground cursor-pointer font-normal"
              >
                I agree to the{" "}
                <button
                  type="button"
                  className="text-primary font-semibold transition-colors"
                >
                  Terms of Service
                </button>{" "}
                and{" "}
                <button
                  type="button"
                  className="text-primary font-semibold transition-colors"
                >
                  Privacy Policy
                </button>
              </Label>
            </motion.div>

            {/* Sign Up Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                disabled={isLoading || !isFormValid}
                className={`w-full text-white font-semibold h-10 rounded-md transition-all duration-300 ${
                  isFormValid
                    ? "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 neon-glow-mixed cursor-pointer"
                    : "bg-muted/50 text-muted-foreground cursor-not-allowed"
                }`}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </motion.div>

            {/* Divider */}
            {/* <motion.div variants={itemVariants} className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-glass-border/30"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background/40 px-2 text-muted-foreground">Or continue with</span>
              </div>
            </motion.div> */}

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

          {/* Sign In Link */}
          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/signin")}
                className="text-primary hover:text-secondary font-semibold transition-colors duration-300"
              >
                Sign In
              </button>
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 20px hsla(316, 100%, 69%, 0.1)",
              "0 0 40px hsla(316, 100%, 69%, 0.2)",
              "0 0 20px hsla(316, 100%, 69%, 0.1)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-4 bg-gradient-to-r from-secondary/5 to-primary/5 rounded-lg -z-10"
        />
      </motion.div>
    </div>
  );
};

export default SignUp;
