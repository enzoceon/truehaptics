import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Play, Square, Copy, Check, ArrowRight, Wand2 } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { getAllPresets, triggerCustom, stopVibration } from "@/lib/haptics";

interface PatternResult {
  name: string;
  description: string;
  pattern: number[];
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  patterns?: PatternResult[];
}

const SUGGESTIONS = [
  "Create a crisp button click",
  "Design a success celebration",
  "Make an explosion effect",
  "Generate a heartbeat rhythm",
  "Build a notification alert",
  "Create a gentle wave pattern",
];

function generateWavePattern(targetDuration: number): number[] {
  const segments = Math.max(3, Math.min(15, Math.floor(targetDuration / 40)));
  const pattern: number[] = [];
  for (let i = 0; i < segments; i++) {
    const mid = segments / 2;
    const distFromMid = Math.abs(i - mid) / mid;
    const base = targetDuration / segments;
    const val = Math.round(i % 2 === 0 ? base * (1 - distFromMid * 0.6) : base * 0.4);
    pattern.push(Math.max(2, val));
  }
  return pattern;
}

function generateRandomPattern(name: string): PatternResult {
  const count = 3 + Math.floor(Math.random() * 10);
  const pattern = Array.from({ length: count }, () => 5 + Math.floor(Math.random() * 80));
  return { name, description: `${count} segments, ${pattern.reduce((a, b) => a + b, 0)}ms total`, pattern };
}

function generatePatterns(query: string): { text: string; patterns: PatternResult[] } {
  const q = query.toLowerCase();
  const allPresets = getAllPresets();

  const words = q.split(/\s+/).filter(w => w.length > 2);
  const matched = allPresets
    .map(p => {
      const searchText = `${p.label} ${p.description} ${p.type} ${p.category}`.toLowerCase();
      const score = words.reduce((s, w) => s + (searchText.includes(w) ? 1 : 0), 0);
      return { preset: p, score };
    })
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(m => ({
      name: m.preset.label,
      description: m.preset.description,
      pattern: typeof m.preset.pattern === "number" ? [m.preset.pattern] : [...m.preset.pattern],
    }));

  const custom: PatternResult[] = [];

  if (q.match(/button|click|tap|press/)) {
    custom.push(
      { name: "Crisp Click", description: "Sharp responsive button tap", pattern: [8] },
      { name: "Soft Press", description: "Gentle confirmation touch", pattern: [4, 20, 6] },
      { name: "Double Confirm", description: "Two-tap confirmation feel", pattern: [6, 40, 10] },
    );
  }
  if (q.match(/success|confirm|done|complete|approve|check/)) {
    custom.push(
      { name: "Quick Win", description: "Fast celebration burst", pattern: [10, 20, 15, 20, 25] },
      { name: "Triumph Rise", description: "Rising confirmation arc", pattern: [5, 15, 8, 15, 12, 15, 20, 30, 35] },
    );
  }
  if (q.match(/error|fail|wrong|invalid|reject/)) {
    custom.push(
      { name: "Error Buzz", description: "Attention-grabbing alert buzz", pattern: [60, 40, 60] },
      { name: "Reject Shake", description: "Wrong input shake feel", pattern: [30, 20, 30, 20, 30] },
    );
  }
  if (q.match(/heart|beat|pulse|life|health/)) {
    custom.push(
      { name: "Heartbeat", description: "Realistic heart pulse rhythm", pattern: [40, 100, 60, 300, 40, 100, 60] },
      { name: "Quick Pulse", description: "Fast rhythmic pulse beat", pattern: [20, 60, 30, 180, 20, 60, 30] },
    );
  }
  if (q.match(/explo|blast|boom|bang|impact|crash/)) {
    custom.push(
      { name: "Explosion", description: "Blast and debris scatter", pattern: [100, 20, 60, 20, 40, 20, 20, 20, 10] },
      { name: "Shockwave", description: "Expanding impact ring", pattern: [80, 10, 50, 15, 30, 20, 15, 25, 8] },
    );
  }
  if (q.match(/notif|alert|ring|alarm|warn|attention/)) {
    custom.push(
      { name: "Ping Alert", description: "Attention notification ping", pattern: [20, 50, 20, 50, 20] },
      { name: "Urgent Buzz", description: "Can't-miss urgent alert", pattern: [60, 30, 60, 30, 60, 30, 60] },
    );
  }
  if (q.match(/wave|ocean|water|flow|gentle|smooth|calm/)) {
    custom.push(
      { name: "Ocean Wave", description: "Rising and falling tide", pattern: [5, 10, 10, 10, 20, 10, 30, 10, 40, 10, 30, 10, 20, 10, 10] },
      { name: "Gentle Flow", description: "Smooth continuous feel", pattern: [8, 20, 12, 20, 16, 20, 12, 20, 8] },
    );
  }
  if (q.match(/game|level|power|coin|collect|pickup/)) {
    custom.push(
      { name: "Coin Collect", description: "Pickup reward sparkle", pattern: [5, 20, 8, 15, 12] },
      { name: "Level Up", description: "Achievement unlocked feel", pattern: [10, 30, 15, 30, 20, 30, 30, 100, 50] },
    );
  }
  if (q.match(/drag|swipe|scroll|slide|pan/)) {
    custom.push(
      { name: "Smooth Drag", description: "Drag feedback ramp", pattern: [5, 10, 8, 10, 12, 10, 15] },
      { name: "Snap Point", description: "Scroll snap landing", pattern: [10, 5, 15] },
    );
  }
  if (q.match(/toggle|switch|on|off|flip/)) {
    custom.push(
      { name: "Toggle On", description: "Switch enabled feel", pattern: [8, 40, 15] },
      { name: "Toggle Off", description: "Switch disabled feel", pattern: [15, 40, 8] },
    );
  }
  if (q.match(/long|epic|cinema|dramatic|intense|big/)) {
    custom.push(
      { name: "Epic Crescendo", description: "Building dramatic intensity", pattern: [5, 30, 10, 25, 15, 20, 25, 15, 35, 10, 50, 8, 70, 5, 90] },
      { name: "Dramatic Arc", description: "Full narrative progression", pattern: [10, 20, 15, 20, 25, 15, 40, 10, 60, 20, 40, 30, 20, 40, 10] },
    );
  }
  if (q.match(/music|rhythm|beat|drum|song|melody/)) {
    custom.push(
      { name: "Drum Beat", description: "4/4 time beat pattern", pattern: [30, 70, 15, 70, 30, 70, 15, 70] },
      { name: "Funk Groove", description: "Syncopated funky rhythm", pattern: [30, 20, 10, 20, 30, 20, 10, 60] },
    );
  }
  if (q.match(/vibr|buzz|motor|haptic|feedback/)) {
    custom.push(
      { name: "Clean Buzz", description: "Pure motor vibration", pattern: [30] },
      { name: "Rhythmic Buzz", description: "Patterned motor buzz", pattern: [15, 30, 15, 30, 15] },
    );
  }
  if (q.match(/thunder|lightning|storm|electric/)) {
    custom.push(
      { name: "Thunder Crack", description: "Lightning then thunder", pattern: [5, 200, 80, 30, 40, 40, 20] },
      { name: "Electric Bolt", description: "Sharp electric discharge", pattern: [3, 5, 8, 3, 20, 2, 5, 8, 40, 3, 10] },
    );
  }

  const durationMatch = q.match(/(\d+)\s*ms/);
  if (durationMatch) {
    const dur = Math.min(10000, Math.max(5, parseInt(durationMatch[1])));
    custom.push(
      { name: `${dur}ms Pulse`, description: `Single ${dur}ms vibration`, pattern: [dur] },
      { name: `${dur}ms Wave`, description: `Wave pattern ~${dur}ms`, pattern: generateWavePattern(dur) },
    );
  }

  if (q.match(/random|surprise|anything|whatever|idk|idea/)) {
    custom.push(generateRandomPattern("Random Alpha"), generateRandomPattern("Random Beta"), generateRandomPattern("Random Gamma"));
  }

  const results = [...custom, ...matched].slice(0, 6);

  if (results.length > 0) {
    return {
      text: `Here are ${results.length} haptic patterns for you! Tap Play to preview, or send any pattern to the Editor for fine-tuning.`,
      patterns: results,
    };
  }

  return {
    text: "I couldn't find an exact match. Try describing:\n• The **feeling** (sharp, gentle, dramatic, smooth)\n• The **use case** (button click, notification, game effect)\n• A **duration** (e.g., \"200ms pulse\")\n• Or say \"random\" for surprises!",
    patterns: [],
  };
}

let msgId = 0;

export default function AIBuilder() {
  const { trigger } = useHaptics();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [playingPattern, setPlayingPattern] = useState<string | null>(null);
  const [copiedPattern, setCopiedPattern] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      stopVibration();
    };
  }, []);

  const handleSend = useCallback(() => {
    const text = input.trim();
    if (!text || isLoading) return;
    trigger("click" as any);
    const userMsg: Message = { id: `msg-${++msgId}`, role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setTimeout(() => {
      const result = generatePatterns(text);
      const aiMsg: Message = { id: `msg-${++msgId}`, role: "assistant", content: result.text, patterns: result.patterns };
      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);
      trigger("success" as any);
    }, 500 + Math.random() * 500);
  }, [input, isLoading, trigger]);

  const handlePlay = useCallback((patternKey: string, pattern: number[]) => {
    if (playingPattern === patternKey) {
      stopVibration();
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      setPlayingPattern(null);
      return;
    }
    stopVibration();
    if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
    triggerCustom(pattern);
    setPlayingPattern(patternKey);
    const duration = pattern.reduce((a, b) => a + b, 0);
    playTimeoutRef.current = setTimeout(() => setPlayingPattern(null), duration + 50);
  }, [playingPattern]);

  const handleCopy = useCallback((patternKey: string, pattern: number[]) => {
    navigator.clipboard.writeText(`navigator.vibrate([${pattern.join(", ")}])`);
    trigger("success" as any);
    setCopiedPattern(patternKey);
    setTimeout(() => setCopiedPattern(null), 2000);
  }, [trigger]);

  const handleSendToEditor = useCallback((pattern: number[]) => {
    window.dispatchEvent(new CustomEvent("load-pattern-to-editor", { detail: { pattern } }));
    window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "builder" } }));
    trigger("success" as any);
  }, [trigger]);

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mb-4 shadow-lg shadow-accent/20">
              <Wand2 className="w-8 h-8 text-accent-foreground" />
            </div>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">AI Pattern Builder</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Describe the haptic feeling you need and I'll generate patterns instantly.
            </p>
            <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setInput(s); trigger("click" as any); }}
                  className="text-left p-3 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <span className="text-xs font-heading text-foreground leading-snug">{s}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[88%] ${msg.role === "user" ? "gradient-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3" : ""}`}>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg gradient-accent flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-accent-foreground" />
                  </div>
                  <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">AI Builder</span>
                </div>
              )}
              <p className={`text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "" : "text-foreground"}`}>{msg.content}</p>

              {msg.patterns && msg.patterns.length > 0 && (
                <div className="mt-3 space-y-2">
                  {msg.patterns.map((p, pi) => {
                    const patKey = `${msg.id}-${pi}`;
                    const isPlaying = playingPattern === patKey;
                    const isCopied = copiedPattern === patKey;
                    const duration = p.pattern.reduce((a, b) => a + b, 0);
                    const maxVal = Math.max(...p.pattern, 1);

                    return (
                      <div key={pi} className="rounded-xl border border-border bg-card overflow-hidden">
                        <div className="p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-heading font-semibold text-xs text-foreground">{p.name}</span>
                            <span className="text-[9px] text-muted-foreground font-heading">{duration}ms · {p.pattern.length} seg</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground mb-2">{p.description}</p>
                          {/* Mini waveform */}
                          <svg width="100%" height={20} viewBox={`0 0 ${Math.max(duration, 1)} 20`} preserveAspectRatio="none" className="rounded overflow-hidden">
                            <rect width={Math.max(duration, 1)} height={20} fill="hsl(var(--secondary))" opacity="0.3" rx="2" />
                            {(() => {
                              let x = 0;
                              return p.pattern.map((val, i) => {
                                const isVib = i % 2 === 0;
                                const barH = isVib ? Math.max(2, (val / maxVal) * 16) : 0;
                                const rect = isVib ? <rect key={i} x={x} y={20 - barH - 1} width={Math.max(val, 1)} height={barH} rx={1} fill="hsl(var(--primary))" opacity={isPlaying ? 0.9 : 0.5} /> : null;
                                x += val;
                                return rect;
                              });
                            })()}
                          </svg>
                        </div>
                        <div className="flex border-t border-border/30">
                          <button onClick={() => handlePlay(patKey, p.pattern)} className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors">
                            {isPlaying ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3" />}
                            {isPlaying ? "Stop" : "Play"}
                          </button>
                          <div className="w-px bg-border/30" />
                          <button onClick={() => handleCopy(patKey, p.pattern)} className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors">
                            {isCopied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                            {isCopied ? "Copied" : "Copy"}
                          </button>
                          <div className="w-px bg-border/30" />
                          <button onClick={() => handleSendToEditor(p.pattern)} className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-primary hover:text-primary/80 transition-colors">
                            <ArrowRight className="w-3 h-3" />
                            Editor
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-1">
            <div className="w-6 h-6 rounded-lg gradient-accent flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-accent-foreground animate-pulse" />
            </div>
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-2 h-2 rounded-full bg-muted-foreground/40" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }} />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border/50 p-3 glass flex-shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Describe the haptic pattern you need..."
            className="flex-1 h-10 px-4 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center disabled:opacity-50 shadow-md shadow-primary/20"
          >
            <Send className="w-4 h-4 text-primary-foreground" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
