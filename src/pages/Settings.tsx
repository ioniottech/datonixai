import { motion } from "framer-motion";
import StarfieldBackground from "@/components/StarfieldBackground";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Settings as SettingsIcon, Bell, Palette, Lock, User, Save } from "lucide-react";
import { useState } from "react";

interface SettingsState {
  theme: "dark" | "light";
  notifications: {
    alerts: boolean;
    updates: boolean;
    reports: boolean;
  };
  displayOptions: {
    animations: boolean;
    compactMode: boolean;
    fullscreenGraphs: boolean;
  };
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) => (
  <motion.button
    onClick={() => onChange(!enabled)}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`relative w-12 h-6 rounded-full transition-colors ${
      enabled ? "bg-primary" : "bg-muted/30"
    }`}
  >
    <motion.div
      animate={{ x: enabled ? 24 : 4 }}
      className="absolute top-1 w-4 h-4 bg-white rounded-full"
    />
  </motion.button>
);

const Settings = () => {
  const [settings, setSettings] = useState<SettingsState>({
    theme: "dark",
    notifications: {
      alerts: true,
      updates: true,
      reports: false,
    },
    displayOptions: {
      animations: true,
      compactMode: false,
      fullscreenGraphs: true,
    },
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const SettingRow = ({ icon: Icon, label, description, children }: {
    icon: any;
    label: string;
    description: string;
    children: React.ReactNode;
  }) => (
    <motion.div
      variants={slideUp}
      className="flex items-center justify-between p-4 rounded-xl bg-muted/10 hover:bg-muted/20 transition-colors"
    >
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-primary/10 mt-1">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );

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
            Settings & Preferences
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Customize your dashboard experience
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
          {/* Appearance Section */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-purple">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="w-5 h-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">Appearance</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                icon={Palette}
                label="Dark Mode"
                description="Use dark theme for reduced eye strain"
              >
                <ToggleSwitch
                  enabled={settings.theme === "dark"}
                  onChange={() => setSettings(s => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}
                />
              </SettingRow>

              <SettingRow
                icon={SettingsIcon}
                label="Animations"
                description="Enable motion effects and transitions"
              >
                <ToggleSwitch
                  enabled={settings.displayOptions.animations}
                  onChange={() => setSettings(s => ({
                    ...s,
                    displayOptions: { ...s.displayOptions, animations: !s.displayOptions.animations }
                  }))}
                />
              </SettingRow>

              <SettingRow
                icon={SettingsIcon}
                label="Compact Mode"
                description="Reduce spacing for more content"
              >
                <ToggleSwitch
                  enabled={settings.displayOptions.compactMode}
                  onChange={() => setSettings(s => ({
                    ...s,
                    displayOptions: { ...s.displayOptions, compactMode: !s.displayOptions.compactMode }
                  }))}
                />
              </SettingRow>
            </div>
          </motion.div>

          {/* Notifications Section */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-pink">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">Notifications</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                icon={Bell}
                label="Alert Notifications"
                description="Receive critical system alerts"
              >
                <ToggleSwitch
                  enabled={settings.notifications.alerts}
                  onChange={() => setSettings(s => ({
                    ...s,
                    notifications: { ...s.notifications, alerts: !s.notifications.alerts }
                  }))}
                />
              </SettingRow>

              <SettingRow
                icon={Bell}
                label="Update Notifications"
                description="Get notified of system updates"
              >
                <ToggleSwitch
                  enabled={settings.notifications.updates}
                  onChange={() => setSettings(s => ({
                    ...s,
                    notifications: { ...s.notifications, updates: !s.notifications.updates }
                  }))}
                />
              </SettingRow>

              <SettingRow
                icon={Bell}
                label="Report Notifications"
                description="Receive automated report summaries"
              >
                <ToggleSwitch
                  enabled={settings.notifications.reports}
                  onChange={() => setSettings(s => ({
                    ...s,
                    notifications: { ...s.notifications, reports: !s.notifications.reports }
                  }))}
                />
              </SettingRow>
            </div>
          </motion.div>

          {/* Security Section */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6 neon-glow-mixed">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-primary" />
              <h2 className="font-display text-lg font-semibold text-foreground">Security</h2>
            </div>

            <div className="space-y-4">
              <SettingRow
                icon={Lock}
                label="Two-Factor Authentication"
                description="Add an extra layer of security"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 text-sm font-medium transition-colors"
                >
                  Enable
                </motion.button>
              </SettingRow>

              <SettingRow
                icon={User}
                label="Session Management"
                description="See active sessions and devices"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 text-sm font-medium transition-colors"
                >
                  View
                </motion.button>
              </SettingRow>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.div variants={slideUp} className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-3 rounded-lg gradient-bg text-primary-foreground font-medium hover:shadow-lg transition-all neon-glow-purple"
            >
              <Save className="w-4 h-4" />
              Save Settings
              <motion.div
                animate={saved ? { scale: [1, 0] } : {}}
                className="ml-2 w-4 h-4 rounded-full bg-emerald-400"
              />
            </motion.button>
          </motion.div>

          {/* Info Section */}
          <motion.div variants={slideUp} className="glass rounded-2xl p-6">
            <h3 className="font-display text-sm font-semibold text-foreground tracking-wider mb-4">
              SYSTEM INFORMATION
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground text-xs">Version</p>
                <p className="font-medium mt-1">1.0.0</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Last Updated</p>
                <p className="font-medium mt-1">Today</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Build</p>
                <p className="font-medium mt-1">prod-2024</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Status</p>
                <p className="font-medium mt-1 text-emerald-400">Operational</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Settings;
