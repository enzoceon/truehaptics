import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import {
  getAllPresets, getAllCategories, getCategoryLabel, getPatternCode, getPatternArray, getPatternDuration,
  triggerCustom, stopVibration,
  type HapticCategory, type HapticPreset,
} from "@/lib/haptics";
import {
  Zap, AlertTriangle, XCircle, CheckCircle, Hand, CircleDot,
  Waves, Heart, ArrowUp, ArrowDown, HelpCircle, Drum,
  MousePointerClick, Bell, Smartphone, Gamepad2, Music, MessageCircle,
  TreePine, Cog, Compass, Sparkles, Copy, Check, Code2, ChevronDown, Search, X,
  ToggleLeft, GripVertical, Layers, Timer, Volume2,
  Droplets, Wind, Bird, Clock, Camera, Lock, BookOpen, ArrowLeft, ArrowRight, Menu, Home,
  Repeat, Repeat1, Play, Square,
  Film, Joystick, HeartPulse, Trophy, PartyPopper, Cloud, Smile, Rocket, Skull,
} from "lucide-react";

const categoryIcons: Record<HapticCategory, typeof Zap> = {
  basic: CircleDot,
  ui: ToggleLeft,
  alerts: Bell,
  gestures: Hand,
  rhythms: Timer,
  effects: Sparkles,
  music: Music,
  games: Gamepad2,
  communication: MessageCircle,
  nature: TreePine,
  mechanical: Cog,
  navigation: Compass,
  songs: Volume2,
  cinematic: Film,
  retro: Joystick,
  wellness: HeartPulse,
  sports: Trophy,
  dance: PartyPopper,
  weather: Cloud,
  emoji: Smile,
  sci_fi: Rocket,
  horror: Skull,
};

const categoryColors: Record<HapticCategory, string> = {
  basic: "gradient-info",
  ui: "gradient-primary",
  alerts: "gradient-warning",
  gestures: "gradient-accent",
  rhythms: "gradient-success",
  effects: "gradient-primary",
  music: "gradient-accent",
  games: "gradient-info",
  communication: "gradient-success",
  nature: "gradient-success",
  mechanical: "gradient-warning",
  navigation: "gradient-info",
  songs: "gradient-accent",
  cinematic: "gradient-primary",
  retro: "gradient-warning",
  wellness: "gradient-success",
  sports: "gradient-info",
  dance: "gradient-accent",
  weather: "gradient-info",
  emoji: "gradient-warning",
  sci_fi: "gradient-primary",
  horror: "gradient-warning",
};

/* ─── Improved Waveform ─── */
function Waveform({ pattern, isActive, height = 40 }: { pattern: number[]; isActive: boolean; height?: number }) {
  const maxVal = Math.max(...pattern, 1);
  const totalDuration = pattern.reduce((s, v) => s + v, 0);

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${totalDuration} ${height}`} preserveAspectRatio="none" className="rounded-md overflow-hidden">
      <rect width={totalDuration} height={height} fill="hsl(var(--secondary))" opacity="0.4" />
      {(() => {
        let x = 0;
        return pattern.map((val, i) => {
          const isVib = i % 2 === 0;
          const barH = isVib ? Math.max(3, (val / maxVal) * (height - 4)) : 0;
          const rect = isVib ? (
            <motion.rect
              key={i}
              x={x}
              y={height - barH - 2}
              width={Math.max(val, 1)}
              height={barH}
              rx={1}
              fill={`hsl(var(--primary))`}
              opacity={isActive ? 0.9 : 0.5}
              animate={isActive ? { opacity: [0.4, 0.9, 0.4] } : {}}
              transition={isActive ? { duration: 0.4, repeat: Infinity, delay: i * 0.05 } : {}}
            />
          ) : null;
          x += val;
          return rect;
        });
      })()}
      {/* Baseline */}
      <line x1={0} y1={height - 1} x2={totalDuration} y2={height - 1} stroke="hsl(var(--border))" strokeWidth={0.5} opacity={0.5} />
    </svg>
  );
}

export default function HapticPlayground() {
  const { trigger, isSupported } = useHaptics();
  const [activePattern, setActivePattern] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<HapticCategory | "all">("all");
  const [expandedPresets, setExpandedPresets] = useState<Set<string>>(new Set());
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [repeatMode, setRepeatMode] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const repeatRef = useRef<ReturnType<typeof setInterval>>();

  const allPresets = getAllPresets();
  const categories = getAllCategories();

  const filteredPresets = allPresets.filter(p => {
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = !searchQuery || p.label.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()) || p.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Cleanup repeat on unmount
  useEffect(() => {
    return () => {
      if (repeatRef.current) clearInterval(repeatRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleTrigger = useCallback((type: string) => {
    // Stop any existing repeat
    if (repeatRef.current) {
      clearInterval(repeatRef.current);
      repeatRef.current = undefined;
    }
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    stopVibration();

    trigger(type as any);
    setActivePattern(type);
    const duration = getPatternDuration(type);

    if (repeatMode) {
      // Repeat the pattern continuously
      const interval = Math.max(duration + 200, 500);
      repeatRef.current = setInterval(() => {
        trigger(type as any);
      }, interval);
      // Don't auto-clear active state in repeat mode
    } else {
      timeoutRef.current = setTimeout(() => setActivePattern(null), Math.max(duration + 100, 300));
    }
  }, [trigger, repeatMode]);

  const stopRepeat = useCallback(() => {
    if (repeatRef.current) {
      clearInterval(repeatRef.current);
      repeatRef.current = undefined;
    }
    stopVibration();
    setActivePattern(null);
  }, []);

  const handleCopy = useCallback((type: string) => {
    const code = getPatternCode(type);
    navigator.clipboard.writeText(code);
    trigger("success" as any);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  }, [trigger]);

  const toggleExpand = useCallback((type: string) => {
    setExpandedPresets(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
    trigger("click" as any);
  }, [trigger]);

  const presetCount = filteredPresets.length;

  return (
    <div className="w-full space-y-4">
      {!isSupported && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-xl border border-warning/30 bg-warning/5 p-4 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div>
            <p className="font-heading font-semibold text-foreground text-sm">Haptics not supported on this device</p>
            <p className="text-muted-foreground text-xs mt-1">Open on mobile to feel vibrations. Visual feedback is shown here.</p>
          </div>
        </motion.div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search patterns..."
          className="w-full h-10 pl-10 pr-10 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin -mx-1 px-1">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => { setSelectedCategory("all"); trigger("click" as any); }}
          className={`shrink-0 h-9 px-4 rounded-xl font-heading font-semibold text-xs transition-all ${
            selectedCategory === "all"
              ? "gradient-primary text-primary-foreground shadow-md shadow-primary/20"
              : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          All ({allPresets.length})
        </motion.button>
        {categories.map(cat => {
          const Icon = categoryIcons[cat];
          const count = allPresets.filter(p => p.category === cat).length;
          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setSelectedCategory(cat); trigger("click" as any); }}
              className={`shrink-0 h-9 px-3 rounded-xl font-heading font-semibold text-xs transition-all flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? "gradient-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {getCategoryLabel(cat)} ({count})
            </motion.button>
          );
        })}
      </div>

      {/* Controls bar */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground font-heading">
          {presetCount} pattern{presetCount !== 1 ? "s" : ""}
          {searchQuery ? ` matching "${searchQuery}"` : ""}
        </p>
        <div className="flex items-center gap-3">
          {/* Repeat toggle */}
          <button
            onClick={() => {
              const next = !repeatMode;
              setRepeatMode(next);
              if (!next) stopRepeat();
              trigger("toggle-on" as any);
            }}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
              repeatMode
                ? "gradient-primary text-primary-foreground shadow-sm"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            {repeatMode ? "Repeat ON" : "Repeat"}
          </button>

          {/* Stop button when repeating */}
          {activePattern && repeatMode && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.9 }}
              onClick={stopRepeat}
              className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-destructive text-destructive-foreground text-[10px] font-heading font-semibold"
            >
              <Square className="w-3 h-3" />
              Stop
            </motion.button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filteredPresets.map((preset) => {
          const patArr = getPatternArray(preset.type);
          const code = getPatternCode(preset.type);
          const isActive = activePattern === preset.type;
          const isExpanded = expandedPresets.has(preset.type);
          const gradientClass = categoryColors[preset.category];

          return (
            <motion.div
              key={preset.type}
              className={`relative rounded-xl border overflow-hidden transition-all duration-200 ${
                isActive
                  ? "border-primary/50 shadow-lg shadow-primary/10"
                  : "border-border/50 hover:border-primary/20"
              } bg-card`}
            >
              {/* Main tap area */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => handleTrigger(preset.type)}
                className="w-full p-3 pb-2 flex flex-col items-center gap-2 text-center"
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0.5 }}
                      animate={{ scale: 3, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className={`absolute inset-0 m-auto w-8 h-8 rounded-full ${gradientClass}`}
                    />
                  )}
                </AnimatePresence>

                <div className={`relative w-10 h-10 rounded-xl ${gradientClass} flex items-center justify-center ${isActive ? "vibrate-visual" : ""}`}>
                  {(() => {
                    const CatIcon = categoryIcons[preset.category];
                    return <CatIcon className="w-5 h-5 text-primary-foreground" />;
                  })()}
                </div>
                <span className="font-heading font-semibold text-xs text-foreground leading-tight">{preset.label}</span>
                <span className="text-[9px] text-muted-foreground leading-tight">{preset.description}</span>
              </motion.button>

              {/* Waveform */}
              <div className="px-3 pb-1">
                <Waveform pattern={patArr} isActive={isActive} height={28} />
              </div>

              {/* Action bar */}
              <div className="flex items-center border-t border-border/30">
                <button
                  onClick={() => toggleExpand(preset.type)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors font-heading"
                >
                  <Code2 className="w-3 h-3" />
                  Code
                  <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-3 h-3" />
                  </motion.div>
                </button>
                <div className="w-px h-4 bg-border/30" />
                <button
                  onClick={() => handleCopy(preset.type)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors font-heading"
                >
                  {copiedType === preset.type ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                  {copiedType === preset.type ? "Copied" : "Copy"}
                </button>
              </div>

              {/* Expanded code - no duplicate waveform */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-t border-border/30"
                  >
                    <div className="p-3 bg-foreground/[0.02]">
                      <code className="text-[10px] font-mono text-foreground/80 break-all leading-relaxed block">{code}</code>
                      <div className="mt-2 flex items-center gap-2 text-[9px] text-muted-foreground font-heading">
                        <span>{patArr.length} segment{patArr.length !== 1 ? "s" : ""}</span>
                        <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                        <span>{getPatternDuration(preset.type)}ms total</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active indicator */}
              {isActive && (
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: repeatMode ? "100%" : "0%" }}
                  transition={repeatMode ? { duration: 2, repeat: Infinity, ease: "linear" } : { duration: 1.5, ease: "linear" }}
                  className="absolute bottom-0 left-0 h-0.5 gradient-primary rounded-full"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {filteredPresets.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-heading font-semibold text-muted-foreground text-sm">No patterns found</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
