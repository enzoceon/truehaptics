import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import type { HapticType } from "@/lib/haptics";
import { getPattern, getPatternDuration } from "@/lib/haptics";
import {
  Zap, AlertTriangle, XCircle, CheckCircle, Hand, CircleDot,
  Waves, Heart, ArrowUp, ArrowDown, HelpCircle, Drum,
  MousePointerClick, Bell, Smartphone, RotateCcw
} from "lucide-react";

const patternConfig: { type: HapticType; label: string; icon: typeof Zap; gradient: string; description: string }[] = [
  { type: "light", label: "Light", icon: CircleDot, gradient: "gradient-info", description: "Subtle touch feedback" },
  { type: "medium", label: "Medium", icon: Hand, gradient: "gradient-primary", description: "Standard interaction" },
  { type: "heavy", label: "Heavy", icon: Zap, gradient: "gradient-accent", description: "Strong emphasis" },
  { type: "click", label: "Click", icon: MousePointerClick, gradient: "gradient-info", description: "Crisp button tap" },
  { type: "success", label: "Success", icon: CheckCircle, gradient: "gradient-success", description: "Confirmation pattern" },
  { type: "error", label: "Error", icon: XCircle, gradient: "gradient-primary", description: "Alert / rejection" },
  { type: "warning", label: "Warning", icon: AlertTriangle, gradient: "gradient-warning", description: "Caution signal" },
  { type: "notification", label: "Notify", icon: Bell, gradient: "gradient-accent", description: "Attention getter" },
  { type: "selection", label: "Select", icon: Smartphone, gradient: "gradient-info", description: "List item pick" },
  { type: "double-tap", label: "Double", icon: Hand, gradient: "gradient-primary", description: "Double-tap feel" },
  { type: "triple-tap", label: "Triple", icon: Hand, gradient: "gradient-accent", description: "Triple-tap feel" },
  { type: "heartbeat", label: "Heart", icon: Heart, gradient: "gradient-primary", description: "Heartbeat rhythm" },
  { type: "ramp-up", label: "Ramp Up", icon: ArrowUp, gradient: "gradient-success", description: "Building intensity" },
  { type: "ramp-down", label: "Ramp Down", icon: ArrowDown, gradient: "gradient-warning", description: "Fading intensity" },
  { type: "sos", label: "SOS", icon: HelpCircle, gradient: "gradient-primary", description: "Morse code SOS" },
  { type: "drum-roll", label: "Drum Roll", icon: Drum, gradient: "gradient-accent", description: "Rapid sequence" },
  { type: "impact", label: "Impact", icon: Waves, gradient: "gradient-info", description: "Collision effect" },
];

export default function HapticPlayground() {
  const { trigger, isSupported } = useHaptics();
  const [activePattern, setActivePattern] = useState<HapticType | null>(null);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const handleTrigger = useCallback((type: HapticType) => {
    trigger(type);
    setActivePattern(type);
    setLastTriggered(type);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    const duration = getPatternDuration(type);
    timeoutRef.current = setTimeout(() => setActivePattern(null), Math.max(duration + 100, 300));
  }, [trigger]);

  return (
    <div className="w-full">
      {!isSupported && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 rounded-lg border border-warning/30 bg-warning/5 p-4 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div>
            <p className="font-heading font-semibold text-foreground text-sm">Haptics not supported on this device</p>
            <p className="text-muted-foreground text-xs mt-1">Open this page on a mobile device or tablet to feel the vibrations. Visual feedback is still shown here.</p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {patternConfig.map(({ type, label, icon: Icon, gradient, description }) => (
          <motion.button
            key={type}
            onClick={() => handleTrigger(type)}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.04, y: -2 }}
            className={`relative overflow-hidden rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-200 border ${
              activePattern === type
                ? "border-primary/50 shadow-lg shadow-primary/10"
                : "border-border/50 hover:border-primary/30"
            } bg-card`}
          >
            <AnimatePresence>
              {activePattern === type && (
                <motion.div
                  initial={{ scale: 0, opacity: 0.5 }}
                  animate={{ scale: 3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 m-auto w-8 h-8 rounded-full ${gradient}`}
                />
              )}
            </AnimatePresence>

            <div className={`relative w-10 h-10 rounded-xl ${gradient} flex items-center justify-center ${
              activePattern === type ? "vibrate-visual" : ""
            }`}>
              <Icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-semibold text-sm text-foreground">{label}</span>
            <span className="text-[10px] text-muted-foreground leading-tight text-center">{description}</span>

            {lastTriggered === type && (
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 1.5, ease: "linear" }}
                className="absolute bottom-0 left-0 h-0.5 gradient-primary rounded-full"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
