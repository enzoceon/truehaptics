import { useState } from "react";
import { motion } from "framer-motion";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { Plus, Minus, Play, Square, RotateCcw, Copy, Check } from "lucide-react";

export default function PatternBuilder() {
  const { trigger } = useHaptics();
  const [segments, setSegments] = useState<{ duration: number; isVibration: boolean }[]>([
    { duration: 20, isVibration: true },
    { duration: 30, isVibration: false },
    { duration: 20, isVibration: true },
  ]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const addSegment = () => {
    trigger("click");
    setSegments((prev) => [
      ...prev,
      { duration: 20, isVibration: prev.length % 2 === 0 },
    ]);
  };

  const removeSegment = (index: number) => {
    trigger("light");
    setSegments((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDuration = (index: number, delta: number) => {
    trigger("click");
    setSegments((prev) =>
      prev.map((seg, i) =>
        i === index ? { ...seg, duration: Math.max(5, Math.min(200, seg.duration + delta)) } : seg
      )
    );
  };

  const playPattern = () => {
    const pattern = segments.map((s) => s.duration);
    triggerCustom(pattern);
    setIsPlaying(true);
    const total = pattern.reduce((a, b) => a + b, 0);
    setTimeout(() => setIsPlaying(false), total);
  };

  const stopPattern = () => {
    stopVibration();
    setIsPlaying(false);
  };

  const reset = () => {
    trigger("warning");
    setSegments([
      { duration: 20, isVibration: true },
      { duration: 30, isVibration: false },
      { duration: 20, isVibration: true },
    ]);
  };

  const patternArray = segments.map((s) => s.duration);
  const codeString = `navigator.vibrate([${patternArray.join(", ")}])`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeString);
    trigger("success");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Segments */}
      <div className="flex flex-wrap gap-2 items-center">
        {segments.map((seg, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, backgroundColor: isPlaying ? undefined : undefined }}
            className={`relative rounded-xl border p-3 flex flex-col items-center gap-1.5 min-w-[72px] ${
              i % 2 === 0
                ? "border-primary/30 bg-primary/5"
                : "border-muted-foreground/20 bg-muted/50"
            }`}
          >
            <span className="text-[9px] uppercase tracking-wider font-heading font-semibold text-muted-foreground">
              {i % 2 === 0 ? "Vibrate" : "Pause"}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => updateDuration(i, -5)}
                className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
              >
                <Minus className="w-3 h-3 text-foreground" />
              </button>
              <span className="font-heading font-bold text-sm w-8 text-center text-foreground">{seg.duration}</span>
              <button
                onClick={() => updateDuration(i, 5)}
                className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
              >
                <Plus className="w-3 h-3 text-foreground" />
              </button>
            </div>
            <span className="text-[9px] text-muted-foreground">ms</span>
            {segments.length > 1 && (
              <button
                onClick={() => removeSegment(i)}
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-destructive flex items-center justify-center"
              >
                <Minus className="w-2.5 h-2.5 text-destructive-foreground" />
              </button>
            )}
          </motion.div>
        ))}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={addSegment}
          className="w-12 h-12 rounded-xl border border-dashed border-primary/40 flex items-center justify-center hover:bg-primary/5 transition-colors"
        >
          <Plus className="w-5 h-5 text-primary" />
        </motion.button>
      </div>

      {/* Waveform visualization */}
      <div className="h-16 bg-secondary/50 rounded-xl flex items-end gap-px px-2 overflow-hidden">
        {segments.map((seg, i) => (
          <motion.div
            key={i}
            layout
            className={`rounded-t-sm ${i % 2 === 0 ? "gradient-primary" : "bg-muted"}`}
            style={{
              height: i % 2 === 0 ? `${Math.min(100, (seg.duration / 200) * 100)}%` : "15%",
              flex: seg.duration,
              opacity: isPlaying ? 0.9 : 0.6,
            }}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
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
          onClick={reset}
          className="h-12 w-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors"
        >
          <RotateCcw className="w-4 h-4 text-muted-foreground" />
        </motion.button>
      </div>

      {/* Code output */}
      <div className="relative rounded-xl bg-foreground/[0.03] border border-border p-4">
        <code className="text-xs font-mono text-foreground break-all">{codeString}</code>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={copyCode}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
        </motion.button>
      </div>
    </div>
  );
}
