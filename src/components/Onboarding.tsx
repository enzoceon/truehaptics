import { useEffect, useRef, useState } from "react";
import { Activity, Smartphone, Layers, Zap, ChevronRight, ChevronLeft, Sun, Moon, Loader2 } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { useTheme } from "@/hooks/useTheme";
import { LIBRARY_PRESET_COUNT } from "@/lib/haptics";

const slides = [
  {
    icon: Activity,
    gradient: "gradient-primary",
    title: "Welcome to TrueHaptics",
    desc: "The ultimate haptic feedback playground for the mobile web. Feel every pattern, build your own, ship it to production.",
  },
  {
    icon: Smartphone,
    gradient: "gradient-accent",
    title: "Built for Touch",
    desc: `${LIBRARY_PRESET_COUNT.toLocaleString()} vibration patterns across a massive category library. Designed for phones and tablets — with visual previews for desktop.`,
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
  const [isCompleting, setIsCompleting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const completeTimersRef = useRef<number[]>([]);
  const { trigger } = useHaptics();
  const { theme, toggle: toggleTheme } = useTheme();
  const isLast = current === slides.length - 1;

  useEffect(() => {
    return () => {
      completeTimersRef.current.forEach((id) => window.clearTimeout(id));
      completeTimersRef.current = [];
    };
  }, []);

  const next = () => {
    if (isCompleting || isExiting) return;
    trigger("light" as any);
    if (isLast) {
      setIsCompleting(true);
      const t1 = window.setTimeout(() => {
        setIsExiting(true);
        const t2 = window.setTimeout(() => {
          onComplete();
        }, 320);
        completeTimersRef.current.push(t2);
      }, 1000);
      completeTimersRef.current.push(t1);
    } else {
      setCurrent((p) => p + 1);
    }
  };

  const back = () => {
    if (isCompleting || isExiting) return;
    trigger("click" as any);
    if (current > 0) setCurrent((p) => p - 1);
  };

  const skip = () => {
    if (isCompleting || isExiting) return;
    trigger("selection" as any);
    onComplete();
  };

  const slide = slides[current];

  return (
    <div
      className={`fixed inset-0 z-50 bg-background flex flex-col transition-all duration-300 ease-out ${
        isExiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{ height: "100dvh" }}
    >
      {/* Top bar with logo and skip */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[8px] gradient-primary flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-primary-foreground" />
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
        <div key={current} className="flex flex-col items-center text-center max-w-sm section-fade-up">
            <div className={`w-24 h-24 rounded-xl ${slide.gradient} flex items-center justify-center mb-8 shadow-lg`}>
              <slide.icon className="w-12 h-12 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              {slide.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {slide.desc}
            </p>
          </div>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {slides.map((_, i) => (
          <div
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
          <button
            onClick={(e) => {
              toggleTheme(e);
            }}
            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center active:scale-[0.96] transition-transform"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-foreground" />
            ) : (
              <Moon className="w-5 h-5 text-foreground" />
            )}
          </button>
        ) : (
          <button
            onClick={back}
            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center active:scale-[0.96] transition-transform"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
        )}

        <button
          onClick={next}
          disabled={isCompleting || isExiting}
          className="h-12 px-8 rounded-xl gradient-primary text-primary-foreground font-heading font-semibold text-sm shadow-lg shadow-primary/20 flex items-center gap-2 active:scale-[0.98] transition-transform disabled:opacity-90"
        >
          {isLast ? "Get Started" : "Next"}
          {isLast && isCompleting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
