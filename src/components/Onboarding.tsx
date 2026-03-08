import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Vibrate, Smartphone, Layers, Zap, ChevronRight, ChevronLeft, Sun, Moon, Droplets } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { useTheme } from "@/hooks/useTheme";

const slides = [
  {
    icon: Vibrate,
    gradient: "gradient-primary",
    title: "Welcome to TrueHaptics",
    desc: "The ultimate haptic feedback playground for the mobile web. Feel every pattern, build your own, ship it to production.",
  },
  {
    icon: Smartphone,
    gradient: "gradient-accent",
    title: "Built for Touch",
    desc: "1000+ vibration patterns across 22 categories. Designed for phones and tablets — with visual previews for desktop.",
  },
  {
    icon: Layers,
    gradient: "gradient-success",
    title: "Build Custom Patterns",
    desc: "Use the Pattern Builder to design sequences, preview waveforms, and export production-ready code instantly.",
  },
  {
    icon: Zap,
    gradient: "gradient-warning",
    title: "Ready to Feel It?",
    desc: "Tap patterns, copy code, and integrate haptics into your apps. Zero dependencies, one file, done.",
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [current, setCurrent] = useState(0);
  const { trigger } = useHaptics();
  const { theme, toggle: toggleTheme } = useTheme();
  const isLast = current === slides.length - 1;

  const next = () => {
    trigger("light" as any);
    if (isLast) {
      onComplete();
    } else {
      setCurrent((p) => p + 1);
    }
  };

  const back = () => {
    trigger("click" as any);
    if (current > 0) setCurrent((p) => p - 1);
  };

  const skip = () => {
    trigger("selection" as any);
    onComplete();
  };

  const slide = slides[current];

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col" style={{ height: "100dvh" }}>
      {/* Top bar with logo and skip */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <Vibrate className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground text-sm">TrueHaptics</span>
        </div>
        <button
          onClick={skip}
          className="text-xs font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-sm"
          >
            <div className={`w-24 h-24 rounded-3xl ${slide.gradient} flex items-center justify-center mb-8 shadow-lg`}>
              <slide.icon className="w-12 h-12 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              {slide.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {slide.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {slides.map((_, i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/20"
            }`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-6 pb-8" style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom))" }}>
        {current === 0 ? (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              trigger("click" as any);
              toggleTheme(e);
            }}
            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-foreground" />
            ) : theme === "dark" ? (
              <Droplets className="w-5 h-5 text-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-foreground" />
            )}
          </motion.button>
        ) : (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={back}
            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </motion.button>
        )}

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={next}
          className="h-12 px-8 rounded-xl gradient-primary text-primary-foreground font-heading font-semibold text-sm shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          {isLast ? "Get Started" : "Next"}
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
