import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import {
  Plus, Minus, Play, Square, RotateCcw, Copy, Check, Trash2,
  Download, Upload, Shuffle, Zap, Clock, Layers, ChevronDown,
  Repeat, Volume2, GripVertical,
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
];

function createSegments(durations: number[]): Segment[] {
  return durations.map((d, i) => ({ id: makeId(), duration: d, isVibration: i % 2 === 0 }));
}

const MAX_DURATION = 10000;

export default function PatternBuilder() {
  const { trigger } = useHaptics();
  const [segments, setSegments] = useState<Segment[]>(() =>
    createSegments([20, 30, 20])
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(-1);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
    };
  }, []);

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

  const playPattern = useCallback(() => {
    const pattern = segments.map((s) => s.duration);
    triggerCustom(pattern);
    setIsPlaying(true);

    let elapsed = 0;
    segments.forEach((seg, i) => {
      setTimeout(() => setPlayingIndex(i), elapsed);
      elapsed += seg.duration;
    });

    if (repeatMode) {
      const total = pattern.reduce((a, b) => a + b, 0);
      repeatIntervalRef.current = setInterval(() => {
        triggerCustom(pattern);
        let e2 = 0;
        segments.forEach((seg, i) => {
          setTimeout(() => setPlayingIndex(i), e2);
          e2 += seg.duration;
        });
      }, total + 200);
    } else {
      const total = pattern.reduce((a, b) => a + b, 0);
      playTimeoutRef.current = setTimeout(() => {
        setIsPlaying(false);
        setPlayingIndex(-1);
      }, total);
    }
  }, [segments, repeatMode]);

  const stopPattern = useCallback(() => {
    stopVibration();
    setIsPlaying(false);
    setPlayingIndex(-1);
    if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
    if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
  }, []);

  const reset = () => {
    trigger("warning");
    stopPattern();
    setSegments(createSegments([20, 30, 20]));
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

  const exportJSON = () => {
    const data = JSON.stringify({ pattern: patternArray, segments: segments.map(s => ({ duration: s.duration, type: s.isVibration ? "vibrate" : "pause" })) }, null, 2);
    navigator.clipboard.writeText(data);
    trigger("success");
  };

  const maxDur = Math.max(...segments.map(s => s.duration), 1);

  return (
    <div className="space-y-5">
      {/* Title row with Templates button inline */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setShowTemplates(!showTemplates); trigger("click"); }}
            className="flex items-center gap-2 h-9 px-4 rounded-xl bg-secondary text-sm font-heading font-semibold text-foreground hover:bg-secondary/80 transition-colors"
          >
            <Layers className="w-4 h-4 text-primary" />
            Templates
            <motion.div animate={{ rotate: showTemplates ? 180 : 0 }}>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </motion.div>
          </button>
        </div>
        <div className="flex gap-2">
          <button onClick={randomize} className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
            <Shuffle className="w-3.5 h-3.5 text-muted-foreground" />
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
            className="overflow-hidden"
          >
            <p className="text-xs text-muted-foreground mb-2 font-heading">Choose a template to load a preset pattern:</p>
            <div className="grid grid-cols-2 gap-2">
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

        <div className="flex flex-wrap gap-2 items-center">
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
                className="text-[9px] uppercase tracking-wider font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                {seg.isVibration ? "⚡ Vibrate" : "⏸ Pause"}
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
                  onChange={e => setDuration(seg.id, parseInt(e.target.value) || 5)}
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
                  className={seg.isVibration ? "h-full gradient-primary rounded-full" : "h-full bg-muted-foreground/20 rounded-full"}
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
          {(() => {
            let x = 0;
            return segments.map((seg, i) => {
              const barH = seg.isVibration ? Math.max(4, (seg.duration / Math.max(maxDur, 1)) * 52) : 0;
              const rect = (
                <motion.rect
                  key={seg.id}
                  x={x}
                  y={64 - barH - 4}
                  width={Math.max(seg.duration, 2)}
                  height={barH}
                  rx={2}
                  fill={seg.isVibration ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                  opacity={playingIndex === i ? 1 : seg.isVibration ? 0.6 : 0.15}
                  animate={playingIndex === i ? { opacity: [0.5, 1, 0.5] } : {}}
                  transition={playingIndex === i ? { duration: 0.2, repeat: Infinity } : {}}
                />
              );
              x += seg.duration;
              return rect;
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

      {/* Code output — editable */}
      <div className="relative rounded-xl bg-foreground/[0.03] border border-border p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-muted-foreground font-heading">Output Code (editable)</span>
          <div className="flex gap-1.5">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={exportJSON}
              className="h-7 px-2.5 rounded-md bg-secondary flex items-center gap-1 text-[10px] font-heading text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="w-3 h-3" />
              JSON
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={copyCode}
              className="h-7 px-2.5 rounded-md bg-secondary flex items-center gap-1 text-[10px] font-heading text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy"}
            </motion.button>
          </div>
        </div>
        <textarea
          value={codeString}
          onChange={(e) => {
            const raw = e.target.value;
            const match = raw.match(/\[([^\]]*)\]/);
            if (match) {
              const nums = match[1]
                .split(",")
                .map((s) => parseInt(s.trim()))
                .filter((n) => !isNaN(n) && n > 0);
              if (nums.length > 0) {
                const clamped = nums.map((n) => Math.max(1, Math.min(MAX_DURATION, n)));
                setSegments(createSegments(clamped));
              }
            }
          }}
          spellCheck={false}
          className="w-full text-xs font-mono text-foreground bg-transparent border-none outline-none resize-none leading-relaxed break-all"
          rows={2}
        />
      </div>
    </div>
  );
}
