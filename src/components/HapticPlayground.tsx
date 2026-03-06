import { useState, useCallback, useRef, useEffect, useMemo, useDeferredValue } from "react";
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
  SlidersHorizontal,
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

type DurationFilter = "all" | "short" | "medium" | "long" | "extra-long";
type ComplexityFilter = "all" | "simple" | "moderate" | "complex" | "ultra";
type SortOption = "default" | "name" | "duration-asc" | "duration-desc" | "segments";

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
  const [showFilters, setShowFilters] = useState(false);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>("all");
  const [complexityFilter, setComplexityFilter] = useState<ComplexityFilter>("all");
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const repeatRef = useRef<ReturnType<typeof setInterval>>();

  const allPresets = getAllPresets();
  const categories = getAllCategories();

  const presetsWithMeta = useMemo(() => {
    return allPresets.map((preset) => {
      const patternArray = typeof preset.pattern === "number" ? [preset.pattern] : preset.pattern;
      const duration = patternArray.reduce((sum, value) => sum + value, 0);
      return {
        ...preset,
        patternArray,
        duration,
        segments: patternArray.length,
        code: typeof preset.pattern === "number" ? `navigator.vibrate(${preset.pattern})` : `navigator.vibrate([${preset.pattern.join(", ")}])`,
        searchableText: `${preset.label} ${preset.description} ${preset.type}`.toLowerCase(),
      };
    });
  }, [allPresets]);

  const categoryCounts = useMemo(() => {
    return allPresets.reduce<Record<string, number>>((acc, preset) => {
      acc[preset.category] = (acc[preset.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [allPresets]);

  const deferredSearchQuery = useDeferredValue(searchQuery);
  const deferredSelectedCategory = useDeferredValue(selectedCategory);
  const deferredDurationFilter = useDeferredValue(durationFilter);
  const deferredComplexityFilter = useDeferredValue(complexityFilter);
  const deferredSortOption = useDeferredValue(sortOption);

  const activeFilterCount = (durationFilter !== "all" ? 1 : 0) + (complexityFilter !== "all" ? 1 : 0) + (sortOption !== "default" ? 1 : 0);

  const filteredPresets = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();

    let result = presetsWithMeta.filter((preset) => {
      const matchesCategory = deferredSelectedCategory === "all" || preset.category === deferredSelectedCategory;
      const matchesSearch = !query || preset.searchableText.includes(query);
      if (!matchesCategory || !matchesSearch) return false;

      if (deferredDurationFilter !== "all") {
        if (deferredDurationFilter === "short" && preset.duration >= 200) return false;
        if (deferredDurationFilter === "medium" && (preset.duration < 200 || preset.duration >= 500)) return false;
        if (deferredDurationFilter === "long" && (preset.duration < 500 || preset.duration >= 1000)) return false;
        if (deferredDurationFilter === "extra-long" && preset.duration < 1000) return false;
      }

      if (deferredComplexityFilter !== "all") {
        if (deferredComplexityFilter === "simple" && preset.segments > 3) return false;
        if (deferredComplexityFilter === "moderate" && (preset.segments < 4 || preset.segments > 8)) return false;
        if (deferredComplexityFilter === "complex" && (preset.segments < 9 || preset.segments > 15)) return false;
        if (deferredComplexityFilter === "ultra" && preset.segments < 16) return false;
      }

      return true;
    });

    if (deferredSortOption === "name") {
      result = [...result].sort((a, b) => a.label.localeCompare(b.label));
    } else if (deferredSortOption === "duration-asc") {
      result = [...result].sort((a, b) => a.duration - b.duration);
    } else if (deferredSortOption === "duration-desc") {
      result = [...result].sort((a, b) => b.duration - a.duration);
    } else if (deferredSortOption === "segments") {
      result = [...result].sort((a, b) => b.segments - a.segments);
    }

    return result;
  }, [presetsWithMeta, deferredSelectedCategory, deferredSearchQuery, deferredDurationFilter, deferredComplexityFilter, deferredSortOption]);

  // Cleanup repeat on unmount
  useEffect(() => {
    return () => {
      if (repeatRef.current) clearInterval(repeatRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleTrigger = useCallback((type: string) => {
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
      const interval = Math.max(duration + 200, 500);
      repeatRef.current = setInterval(() => {
        trigger(type as any);
      }, interval);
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

  const clearFilters = () => {
    setDurationFilter("all");
    setComplexityFilter("all");
    setSortOption("default");
    trigger("click" as any);
  };

  const presetCount = filteredPresets.length;

  const renderedPresetCards = useMemo(() => {
    return filteredPresets.map((preset) => {
      const patArr = preset.patternArray;
      const code = preset.code;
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

          <div className="px-3 pb-1">
            <Waveform pattern={patArr} isActive={isActive} height={28} />
          </div>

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
                    <span>{preset.duration}ms total</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
    });
  }, [filteredPresets, activePattern, expandedPresets, copiedType, repeatMode, handleTrigger, toggleExpand, handleCopy]);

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

      {/* Search + Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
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
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => { setShowFilters(!showFilters); trigger("click" as any); }}
          className={`relative h-10 w-10 shrink-0 rounded-xl border flex items-center justify-center transition-all ${
            showFilters || activeFilterCount > 0
              ? "gradient-primary text-primary-foreground border-transparent shadow-md shadow-primary/20"
              : "border-border bg-card text-muted-foreground hover:text-foreground"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </motion.button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="rounded-xl border border-border bg-card p-4 space-y-4">
          {/* Duration */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Duration</span>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-[10px] font-heading font-semibold text-destructive hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "all", label: "All" },
                { value: "short", label: "Short (<200ms)" },
                { value: "medium", label: "Medium (200-500ms)" },
                { value: "long", label: "Long (500ms-1s)" },
                { value: "extra-long", label: "Extra Long (1s+)" },
              ] as { value: DurationFilter; label: string }[]).map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setDurationFilter(opt.value); trigger("click" as any); }}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                    durationFilter === opt.value
                      ? "gradient-primary text-primary-foreground shadow-sm"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Complexity */}
          <div>
            <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Complexity</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "all", label: "All" },
                { value: "simple", label: "Simple (1-3)" },
                { value: "moderate", label: "Moderate (4-8)" },
                { value: "complex", label: "Complex (9-15)" },
                { value: "ultra", label: "Ultra (16+)" },
              ] as { value: ComplexityFilter; label: string }[]).map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setComplexityFilter(opt.value); trigger("click" as any); }}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                    complexityFilter === opt.value
                      ? "gradient-primary text-primary-foreground shadow-sm"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">Sort By</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {([
                { value: "default", label: "Default" },
                { value: "name", label: "Name (A-Z)" },
                { value: "duration-asc", label: "Duration ↑" },
                { value: "duration-desc", label: "Duration ↓" },
                { value: "segments", label: "Most Segments" },
              ] as { value: SortOption; label: string }[]).map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setSortOption(opt.value); trigger("click" as any); }}
                  className={`h-7 px-3 rounded-lg text-[10px] font-heading font-semibold transition-all ${
                    sortOption === opt.value
                      ? "gradient-primary text-primary-foreground shadow-sm"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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
          const count = categoryCounts[cat] ?? 0;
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
          {activeFilterCount > 0 ? ` (${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""})` : ""}
        </p>
        <div className="flex items-center gap-3">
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

              <div className="px-3 pb-1">
                <Waveform pattern={patArr} isActive={isActive} height={28} />
              </div>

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
          <p className="text-xs text-muted-foreground/60 mt-1">Try a different search, category, or filter</p>
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} className="mt-3 text-xs font-heading font-semibold text-primary hover:underline">
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
