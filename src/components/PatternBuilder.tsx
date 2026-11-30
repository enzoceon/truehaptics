import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import { useIsMobile } from "@/hooks/use-mobile";
import { stopVibration } from "@/lib/haptics";
import {
  Plus, Minus, Play, Square, RotateCcw, Copy, Check, Trash2,
  Download, Upload, Shuffle, Zap, Pause, Clock, Layers, ChevronDown,
  Repeat, Volume2, GripVertical, Pencil, Eye, FileCode, FileUp, ClipboardPaste,
} from "lucide-react";

interface Segment {
  id: string;
  duration: number;
  isVibration: boolean;
}

let segId = 0;
const makeId = () => `seg-${++segId}`;

const TEMPLATES = [
  { name: "Simple Tap", segments: [20] },
  { name: "Double Tap", segments: [15, 80, 15] },
  { name: "Success", segments: [20, 30, 20] },
  { name: "Error", segments: [60, 40, 60] },
  { name: "Heartbeat", segments: [40, 100, 60, 300, 40, 100, 60] },
  { name: "Ramp Up", segments: [5, 30, 10, 30, 20, 30, 40, 30, 60] },
  { name: "SOS", segments: [20, 60, 20, 60, 20, 140, 50, 60, 50, 60, 50, 140, 20, 60, 20, 60, 20] },
  { name: "Bounce", segments: [40, 60, 30, 50, 20, 40, 10, 30, 5] },
  { name: "Soft Pulse", segments: [25, 120, 25, 220, 25] },
  { name: "Alarm", segments: [70, 40, 70, 40, 70, 180] },
  { name: "Typing", segments: [10, 35, 10, 35, 10] },
  { name: "Power Up", segments: [10, 20, 20, 20, 35, 20, 55] },
  { name: "Incoming Call", segments: [120, 70, 120, 300, 120, 70, 120] },
  { name: "Wave", segments: [15, 25, 25, 25, 35, 25, 45, 25, 35, 25, 25] },
  { name: "Countdown", segments: [20, 180, 20, 180, 20, 180, 60] },
  { name: "Drum Roll", segments: [12, 18, 12, 18, 12, 18, 12, 18, 30] },
];

function createSegments(durations: number[]): Segment[] {
  return durations.map((d, i) => ({ id: makeId(), duration: d, isVibration: i % 2 === 0 }));
}

const MAX_DURATION = 10000;

export default function PatternBuilder() {
  const { trigger } = useHaptics();
  const isMobile = useIsMobile();
  const [segments, setSegments] = useState<Segment[]>(() =>
    createSegments([20, 30, 20])
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedJSON, setCopiedJSON] = useState(false);
  const [pasted, setPasted] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(-1);
  const [editMode, setEditMode] = useState(false);
  const [segmentsExpanded, setSegmentsExpanded] = useState(true);
  const [editValue, setEditValue] = useState("");
  const [showJSON, setShowJSON] = useState(false);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const segmentTimeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stoppedRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const templatesPanelRef = useRef<HTMLDivElement>(null);

  const clearPlaybackTimers = useCallback(() => {
    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
      playTimeoutRef.current = undefined;
    }
    if (repeatIntervalRef.current) {
      clearInterval(repeatIntervalRef.current);
      repeatIntervalRef.current = undefined;
    }
    segmentTimeoutRefs.current.forEach(clearTimeout);
    segmentTimeoutRefs.current = [];
    // Force-cancel any active vibration multiple times to ensure it stops
    try { navigator.vibrate(0); } catch {}
    try { navigator.vibrate(0); } catch {}
  }, []);

  useEffect(() => {
    return () => {
      clearPlaybackTimers();
      stopVibration();
    };
  }, [clearPlaybackTimers]);

  useEffect(() => {
    if (!showTemplates) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (templatesPanelRef.current && target && !templatesPanelRef.current.contains(target)) {
        setShowTemplates(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [showTemplates]);

  const addSegment = () => {
    trigger("click");
    setSegments((prev) => [
      ...prev,
      { id: makeId(), duration: 20, isVibration: prev.length % 2 === 0 },
    ]);
  };

  const removeSegment = (id: string) => {
    trigger("light");
    setSegments((prev) => prev.filter((s) => s.id !== id));
  };

  const updateDuration = (id: string, delta: number) => {
    trigger("click");
    setSegments((prev) =>
      prev.map((seg) =>
        seg.id === id ? { ...seg, duration: Math.max(5, Math.min(MAX_DURATION, seg.duration + delta)) } : seg
      )
    );
  };

  const setDuration = (id: string, val: number) => {
    setSegments((prev) =>
      prev.map((seg) =>
        seg.id === id ? { ...seg, duration: Math.max(5, Math.min(MAX_DURATION, val)) } : seg
      )
    );
  };

  const toggleSegmentType = (id: string) => {
    trigger("toggle-on");
    setSegments((prev) =>
      prev.map((seg) =>
        seg.id === id ? { ...seg, isVibration: !seg.isVibration } : seg
      )
    );
  };

  const patternArray = segments.map((s) => s.duration);
  const totalDuration = patternArray.reduce((a, b) => a + b, 0);
  const codeString = `navigator.vibrate([${patternArray.join(", ")}])`;
  const jsonData = JSON.stringify(
    {
      pattern: patternArray,
      totalDuration,
      segmentCount: segments.length,
      segments: segments.map((s) => ({
        duration: s.duration,
        type: s.isVibration ? "vibrate" : "pause",
      })),
    },
    null,
    2
  );

  // Robust segment-by-segment playback: fires navigator.vibrate() per segment
  // instead of one giant array, preventing browser cutoff on long patterns.
  const playSegmentBySegment = useCallback((timeline: Segment[]) => {
    segmentTimeoutRefs.current.forEach(clearTimeout);
    segmentTimeoutRefs.current = [];

    let elapsed = 0;
    timeline.forEach((seg, i) => {
      const timer = setTimeout(() => {
        if (stoppedRef.current) return;
        setPlayingIndex(i);
        if (seg.isVibration) {
          try { navigator.vibrate(seg.duration); } catch {}
        }
      }, elapsed);
      segmentTimeoutRefs.current.push(timer);
      elapsed += seg.duration;
    });

    const resetTimer = setTimeout(() => setPlayingIndex(-1), elapsed);
    segmentTimeoutRefs.current.push(resetTimer);

    return elapsed;
  }, []);

  const playPattern = useCallback(() => {
    if (segments.length === 0) return;

    stoppedRef.current = false;
    clearPlaybackTimers();
    stopVibration();
    setIsPlaying(true);

    const total = playSegmentBySegment(segments);

    if (repeatMode) {
      const loopDelay = Math.max(total + 120, 240);
      repeatIntervalRef.current = setInterval(() => {
        stopVibration();
        playSegmentBySegment(segments);
      }, loopDelay);
      return;
    }

    playTimeoutRef.current = setTimeout(() => {
      stopVibration();
      setIsPlaying(false);
      setPlayingIndex(-1);
    }, total + 24);
  }, [segments, repeatMode, clearPlaybackTimers, playSegmentBySegment]);

  const stopPattern = useCallback(() => {
    stoppedRef.current = true;
    clearPlaybackTimers();
    stopVibration();
    // Extra insurance: force-cancel vibration again after a tick
    setTimeout(() => {
      try { navigator.vibrate(0); } catch {}
    }, 0);
    setIsPlaying(false);
    setPlayingIndex(-1);
  }, [clearPlaybackTimers]);

  // Listen for patterns sent from AI Builder
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.pattern && Array.isArray(detail.pattern)) {
        stopPattern();
        const clamped = detail.pattern.map((n: number) => Math.max(1, Math.min(MAX_DURATION, Math.round(n))));
        setSegments(createSegments(clamped));
      }
    };
    window.addEventListener("load-pattern-to-editor", handler);
    return () => window.removeEventListener("load-pattern-to-editor", handler);
  }, [stopPattern]);

  // Re-trigger playback if segments or repeat mode change while playing
  useEffect(() => {
    if (!isPlaying) return;
    // Small delay to allow state to settle, then restart
    const id = setTimeout(() => {
      playPattern();
    }, 16);
    return () => clearTimeout(id);
  }, [segments, repeatMode, isPlaying, playPattern]);

  const reset = () => {
    trigger("warning");
    stopPattern();
    setSegments(createSegments([20, 30, 20]));
    setEditMode(false);
    setShowJSON(false);
  };

  const randomize = () => {
    trigger("sparkle");
    const count = 3 + Math.floor(Math.random() * 8);
    const durations = Array.from({ length: count }, () => 5 + Math.floor(Math.random() * 96));
    setSegments(createSegments(durations));
  };

  const loadTemplate = (template: typeof TEMPLATES[0]) => {
    trigger("success");
    stopPattern();
    setSegments(createSegments(template.segments));
    setShowTemplates(false);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeString);
    trigger("success");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyJSON = () => {
    navigator.clipboard.writeText(jsonData);
    trigger("success");
    setCopiedJSON(true);
    setTimeout(() => setCopiedJSON(false), 2000);
  };

  const pasteCode = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        const success = parseAndLoadCode(text);
        if (success) {
          trigger("success");
          setPasted(true);
          setTimeout(() => setPasted(false), 2000);
        } else {
          trigger("error");
        }
      }
    } catch {
      trigger("error");
    }
  };

  const parseAndLoadCode = (raw: string) => {
    // Try to parse navigator.vibrate([...]) or just [...]
    const arrayMatch = raw.match(/\[([^\]]*)\]/);
    if (arrayMatch) {
      const nums = arrayMatch[1]
        .split(",")
        .map((s) => parseInt(s.trim()))
        .filter((n) => !isNaN(n) && n > 0);
      if (nums.length > 0) {
        const clamped = nums.map((n) => Math.max(1, Math.min(MAX_DURATION, n)));
        setSegments(createSegments(clamped));
        return true;
      }
    }
    // Try JSON format with pattern array
    try {
      const parsed = JSON.parse(raw);
      if (parsed.pattern && Array.isArray(parsed.pattern)) {
        const nums = parsed.pattern.filter((n: any) => typeof n === "number" && n > 0);
        if (nums.length > 0) {
          const clamped = nums.map((n: number) => Math.max(1, Math.min(MAX_DURATION, n)));
          setSegments(createSegments(clamped));
          return true;
        }
      }
    } catch {}
    return false;
  };

  const handleUploadCode = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      if (text) {
        const success = parseAndLoadCode(text);
        if (success) {
          trigger("success");
        } else {
          trigger("error");
        }
      }
    };
    reader.readAsText(file);
    // Reset so the same file can be re-uploaded
    e.target.value = "";
  };

  const handleEditToggle = () => {
    if (!editMode) {
      setEditValue(codeString);
    }
    setEditMode(!editMode);
    trigger("click");
  };

  const handleEditChange = (val: string) => {
    setEditValue(val);
    parseAndLoadCode(val);
  };

  const maxDur = Math.max(...segments.map((s) => s.duration), 1);

  return (
    <div className="space-y-5">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".js,.ts,.json,.txt"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Title row with Templates + Upload buttons */}
      <div ref={templatesPanelRef} className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setShowTemplates(!showTemplates); trigger("click"); }}
            className="flex items-center gap-2 h-9 px-3.5 rounded-xl bg-secondary text-xs sm:text-sm font-heading font-semibold text-foreground hover:bg-secondary/80 transition-colors whitespace-nowrap"
          >
            <Layers className="w-4 h-4 text-primary" />
            Template
            <motion.div animate={{ rotate: showTemplates ? 180 : 0 }}>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </motion.div>
          </button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleUploadCode}
            className="flex items-center gap-2 h-9 px-3.5 rounded-xl bg-secondary text-xs sm:text-sm font-heading font-semibold text-foreground hover:bg-secondary/80 transition-colors whitespace-nowrap"
          >
            <FileUp className="w-4 h-4 text-primary" />
            <span className="leading-none">Upload Code</span>
          </motion.button>
        </div>
        <div className="flex gap-2">
          {!isMobile && (
            <button onClick={randomize} className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
              <Shuffle className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          )}
          <button
            onClick={() => { setSegmentsExpanded(!segmentsExpanded); trigger("click"); }}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <motion.div animate={{ rotate: segmentsExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Templates expandable */}
      <AnimatePresence>
        {showTemplates && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-xs text-muted-foreground mb-2 font-heading">Choose a template to load a preset pattern:</p>
            <div className="grid max-h-[212px] grid-cols-2 gap-2 overflow-y-auto pr-1 scrollbar-thin">
              {TEMPLATES.map((t) => (
                <motion.button
                  key={t.name}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => loadTemplate(t)}
                  className="text-left rounded-xl border border-border p-3 bg-card hover:border-primary/30 transition-colors"
                >
                  <span className="font-heading font-semibold text-xs text-foreground">{t.name}</span>
                  <span className="block text-[9px] text-muted-foreground mt-0.5">{t.segments.length} segments · {t.segments.reduce((a, b) => a + b, 0)}ms</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Segments */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-heading">{segments.length} segments · {totalDuration}ms total</span>
          <span className="text-[10px] text-muted-foreground font-heading">Max per segment: {MAX_DURATION}ms</span>
        </div>

        <div className="relative mt-2 pt-2">
          <div
            className={`flex flex-wrap gap-2 items-center transition-all duration-300 p-1 ${
              !segmentsExpanded && segments.length > 4 ? "max-h-[130px] overflow-y-auto overscroll-contain pr-1 scrollbar-thin" : "max-h-none overflow-visible"
            }`}
          >
            {segments.map((seg, i) => (
              <motion.div
                key={seg.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: playingIndex === i ? 1.05 : 1,
                  borderColor: playingIndex === i ? "hsl(var(--primary))" : undefined,
                }}
                className={`relative rounded-xl border p-3 flex flex-col items-center gap-1.5 min-w-[76px] transition-colors ${
                  seg.isVibration
                    ? "border-primary/30 bg-primary/5"
                    : "border-muted-foreground/20 bg-muted/50"
                }`}
              >
                {/* Type toggle */}
                <button
                  onClick={() => toggleSegmentType(seg.id)}
                  className="text-[9px] uppercase tracking-wider font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  {seg.isVibration ? (
                    <>
                      <Zap className="w-2.5 h-2.5 text-primary" />
                      <span>Vibrate</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-2.5 h-2.5 text-muted-foreground" />
                      <span>Pause</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => updateDuration(seg.id, -5)}
                    className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors active:scale-90"
                  >
                    <Minus className="w-3 h-3 text-foreground" />
                  </button>
                  <input
                    type="number"
                    value={seg.duration}
                    onChange={(e) => setDuration(seg.id, parseInt(e.target.value) || 5)}
                    className="w-14 h-6 text-center font-heading font-bold text-sm text-foreground bg-transparent border-none outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    onClick={() => updateDuration(seg.id, 5)}
                    className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors active:scale-90"
                  >
                    <Plus className="w-3 h-3 text-foreground" />
                  </button>
                </div>
                <span className="text-[9px] text-muted-foreground">ms</span>

                {/* Intensity bar */}
                <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className={seg.isVibration ? "h-full bg-primary rounded-full" : "h-full bg-muted-foreground/20 rounded-full"}
                    style={{ width: `${(seg.duration / Math.max(maxDur, 1)) * 100}%` }}
                    layout
                  />
                </div>

                {segments.length > 1 && (
                  <button
                    onClick={() => removeSegment(seg.id)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive flex items-center justify-center shadow-sm"
                  >
                    <Minus className="w-3 h-3 text-destructive-foreground" />
                  </button>
                )}
              </motion.div>
            ))}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={addSegment}
              className="w-14 h-14 rounded-xl border border-dashed border-primary/40 flex items-center justify-center hover:bg-primary/5 transition-colors"
            >
              <Plus className="w-5 h-5 text-primary" />
            </motion.button>
          </div>

          {/* Fade overlay when collapsed */}
          {!segmentsExpanded && segments.length > 4 && (
            <div
              className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
              style={{ background: "linear-gradient(to top, hsl(var(--background)), transparent)" }}
            />
          )}
        </div>

        {/* Expand/collapse button inline */}
        {segments.length > 4 && (
          <button
            onClick={() => { setSegmentsExpanded(!segmentsExpanded); trigger("click"); }}
            className="w-full flex items-center justify-center gap-1.5 h-8 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-[10px] font-heading font-semibold text-muted-foreground"
          >
            <motion.div animate={{ rotate: segmentsExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.div>
            {segmentsExpanded ? `Collapse all ${segments.length} segments` : `Show all ${segments.length} segments`}
          </button>
        )}
      </div>

      {/* Waveform visualization */}
      <div className="rounded-xl bg-secondary/30 border border-border p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-muted-foreground font-heading flex items-center gap-1">
            <Volume2 className="w-3 h-3" /> Waveform Preview
          </span>
          <span className="text-[10px] text-muted-foreground font-heading flex items-center gap-1">
            <Clock className="w-3 h-3" /> {totalDuration}ms
          </span>
        </div>
        <svg width="100%" height={64} viewBox={`0 0 ${Math.max(totalDuration, 100)} 64`} preserveAspectRatio="none" className="rounded-lg overflow-hidden">
          <rect width={Math.max(totalDuration, 100)} height={64} fill="hsl(var(--secondary))" opacity={0.3} />
          {Array.from({ length: 3 }).map((_, i) => (
            <line key={`g${i}`} x1={0} y1={(64 / 4) * (i + 1)} x2={Math.max(totalDuration, 100)} y2={(64 / 4) * (i + 1)} stroke="hsl(var(--border))" strokeWidth={0.3} opacity={0.3} />
          ))}
          {(() => {
            let x = 0;
            return segments.map((seg, i) => {
              const barH = seg.isVibration ? Math.max(4, (seg.duration / Math.max(maxDur, 1)) * 52) : 0;
              const elements = (
                <g key={seg.id}>
                  {seg.isVibration && (
                    <motion.rect
                      x={x}
                      y={64 - barH - 4}
                      width={Math.max(seg.duration, 2)}
                      height={barH}
                      rx={2}
                      fill="hsl(var(--primary))"
                      opacity={playingIndex === i ? 1 : 0.6}
                      animate={playingIndex === i ? { opacity: [0.5, 1, 0.5] } : {}}
                      transition={playingIndex === i ? { duration: 0.2, repeat: Infinity } : {}}
                    />
                  )}
                  {!seg.isVibration && (
                    <motion.rect
                      x={x}
                      y={56}
                      width={Math.max(seg.duration, 2)}
                      height={4}
                      rx={2}
                      fill="hsl(var(--muted-foreground))"
                      opacity={0.15}
                    />
                  )}
                </g>
              );
              x += seg.duration;
              return elements;
            });
          })()}
          <line x1={0} y1={63} x2={Math.max(totalDuration, 100)} y2={63} stroke="hsl(var(--border))" strokeWidth={0.5} />
        </svg>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={isPlaying ? stopPattern : playPattern}
          className={`flex-1 h-12 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
            isPlaying
              ? "bg-destructive text-destructive-foreground"
              : "gradient-primary text-primary-foreground"
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? "Stop" : "Play Pattern"}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => { setRepeatMode(!repeatMode); trigger("toggle-on"); }}
          className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-all ${
            repeatMode ? "gradient-primary text-primary-foreground border-transparent" : "border-border hover:bg-secondary"
          }`}
        >
          <Repeat className={`w-4 h-4 ${repeatMode ? "" : "text-muted-foreground"}`} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={reset}
          className="h-12 w-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors"
        >
          <RotateCcw className="w-4 h-4 text-muted-foreground" />
        </motion.button>
      </div>

      {/* ─── Code Output Section ─── */}
      <div className="rounded-xl border border-border overflow-hidden bg-card">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-primary" />
            <span className="font-heading font-semibold text-xs text-foreground">Output</span>
          </div>
          <div className="flex items-center gap-1.5">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleEditToggle}
              className={`h-7 px-2.5 rounded-md flex items-center gap-1 text-[10px] font-heading font-semibold transition-all ${
                editMode
                  ? "gradient-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {editMode ? <Eye className="w-3 h-3" /> : <Pencil className="w-3 h-3" />}
              {editMode ? "View" : "Edit"}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={copyCode}
              className="h-7 px-2.5 rounded-md bg-secondary flex items-center gap-1 text-[10px] font-heading text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy"}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={pasteCode}
              className="h-7 px-2.5 rounded-md bg-secondary flex items-center gap-1 text-[10px] font-heading text-muted-foreground hover:text-foreground transition-colors"
            >
              {pasted ? <Check className="w-3 h-3 text-success" /> : <ClipboardPaste className="w-3 h-3" />}
              {pasted ? "Pasted" : "Paste"}
            </motion.button>
          </div>
        </div>

        {/* Code body */}
        <div className="p-4">
          <AnimatePresence mode="wait">
            {editMode ? (
              <motion.div
                key="editor"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-[10px] text-muted-foreground font-heading mb-2">
                  Edit the array values below. Changes update the builder in real-time.
                </p>
                <textarea
                  value={editValue}
                  onChange={(e) => handleEditChange(e.target.value)}
                  spellCheck={false}
                  className="allow-text-select w-full text-xs font-mono text-foreground bg-secondary/40 border border-border rounded-lg p-3 outline-none resize-none leading-relaxed focus:ring-2 focus:ring-primary/30 transition-all"
                  rows={3}
                  placeholder="navigator.vibrate([20, 30, 20])"
                />
              </motion.div>
            ) : (
              <motion.div
                key="view"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <pre className="allow-text-select text-xs font-mono text-foreground/80 break-all leading-relaxed whitespace-pre-wrap">
                  <code>{codeString}</code>
                </pre>
                <div className="mt-2 flex items-center gap-2 text-[9px] text-muted-foreground font-heading">
                  <span>{segments.length} segment{segments.length !== 1 ? "s" : ""}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                  <span>{totalDuration}ms total</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* JSON section */}
        <div className="border-t border-border">
          <div className="flex items-center justify-between px-4 py-2.5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Download className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <button
                onClick={() => { setShowJSON(!showJSON); trigger("click"); }}
                className="text-[11px] font-heading font-semibold text-foreground hover:opacity-80 transition-opacity"
              >
                Full JSON
              </button>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={copyJSON}
                className="h-7 px-3 rounded-md bg-secondary flex items-center gap-1.5 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                {copiedJSON ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                {copiedJSON ? "Copied" : "Copy JSON Code"}
              </motion.button>
            </div>

            <button
              onClick={() => { setShowJSON(!showJSON); trigger("click"); }}
              className="h-7 w-7 rounded-md bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showJSON ? "Collapse JSON" : "Expand JSON"}
            >
              <motion.div animate={{ rotate: showJSON ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="w-3.5 h-3.5" />
              </motion.div>
            </button>
          </div>

          <AnimatePresence>
            {showJSON && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4">
                  <pre className="allow-text-select text-[10px] font-mono text-foreground/80 leading-relaxed whitespace-pre-wrap bg-secondary/40 rounded-lg p-3 border border-border max-h-60 overflow-y-auto scrollbar-thin">
                    <code>{jsonData}</code>
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
