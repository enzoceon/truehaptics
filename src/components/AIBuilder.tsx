import { useState, useRef, useEffect, useCallback, type ComponentPropsWithoutRef } from "react";
import {
  Send,
  Bot,
  Play,
  Square,
  Copy,
  Check,
  ArrowRight,
  Loader2,
  Repeat,
  Download,
  Mic,
  MicOff,
  Plus,
  Sparkles,
  Zap,
  Layers,
  Code2,
  Activity,
  Flame,
  Heart,
  Car,
  Volume2,
  Cpu,
  AlertCircle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { toast } from "sonner";
import {
  streamLocalChat,
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  type PatternResult,
  type ActionCommand,
  type ChoiceSlot,
} from "@/lib/webllm";
import { saveCustomPresetToPlayground } from "@/hooks/useCustomPresets";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  patterns?: PatternResult[];
  actions?: ActionCommand[];
  choiceSlots?: ChoiceSlot[];
  isStreaming?: boolean;
}

interface AIBuilderProps {}

const SUGGESTIONS = [
  "Create a car engine starting vibration",
  "Generate a heartbeat that gets faster",
  "Make a realistic car horn vibration",
  "Create a rhythmic phonk-inspired haptic",
  "Generate a powerful explosion vibration",
  "Make a double-tap notification",
];

const AI_CHAT_STORAGE_KEY = "truehaptics_ai_chat_messages";

function loadStoredMessages(): Message[] {
  try {
    const raw = localStorage.getItem(AI_CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m): m is Message =>
        Boolean(m) &&
        typeof m === "object" &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    );
  } catch {
    return [];
  }
}

function saveStoredMessages(messages: Message[]) {
  try {
    localStorage.setItem(AI_CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-50)));
  } catch {}
}

function getLoadingMessages(input: string): string[] {
  const lower = input.trim().toLowerCase();
  const isGreeting = /^(hi|hey|hello|sup|yo|what'?s up|howdy|hola)\b/.test(lower);
  if (isGreeting) return ["Synthesizing response...", "Formulating tactile dynamics..."];
  const isCode = /code|snippet|implement|javascript|typescript|navigator\.vibrate|flutter|swift|kotlin/.test(lower);
  if (isCode) return ["Analyzing framework APIs...", "Structuring production code...", "Optimizing motor timings..."];
  const isPlay = /play|start|run|execute|test|try/.test(lower);
  if (isPlay) return ["Preparing pattern...", "Initializing tactile pulse..."];
  const isStop = /stop|pause|end|halt/.test(lower);
  if (isStop) return ["Resetting vibration state..."];
  const isBuild = /create|make|build|generate|design|craft/.test(lower);
  if (isBuild)
    return [
      "Deconstructing physical acoustics...",
      "Calculating millisecond duty cycles...",
      "Synthesizing haptic envelope...",
      "Calibrating motor cadence...",
    ];
  const isModify = /change|modify|edit|adjust|longer|shorter|faster|slower|reverse|combine|mix|morph/.test(lower);
  if (isModify)
    return ["Recalibrating previous pattern...", "Scaling pulse intervals...", "Applying frequency adjustment..."];
  const isMusic = /music|bpm|beat|rhythm|tempo|phonk|song/.test(lower);
  if (isMusic) return ["Calculating tempo intervals...", "Generating rhythmic cadence...", "Structuring beat grid..."];
  return ["Analyzing physical tactile dynamics...", "Synthesizing haptic pattern...", "Formulating vibration rhythm..."];
}

let lastUsedLoadingMsgs: string[] = [];
function getUniqueLoadingMessages(input: string): string[] {
  const msgs = getLoadingMessages(input);
  const fresh = msgs.filter((m) => !lastUsedLoadingMsgs.includes(m));
  const result = fresh.length > 0 ? fresh : msgs;
  lastUsedLoadingMsgs = [...result];
  if (lastUsedLoadingMsgs.length > 6) lastUsedLoadingMsgs = lastUsedLoadingMsgs.slice(-6);
  return result;
}

let msgId = 0;

export default function AIBuilder(_props: AIBuilderProps = {}) {
  const { trigger } = useHaptics();
  const [messages, setMessages] = useState<Message[]>(() => loadStoredMessages());
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [playingPattern, setPlayingPattern] = useState<string | null>(null);
  const [copiedPattern, setCopiedPattern] = useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [activeLoadingMsgs, setActiveLoadingMsgs] = useState<string[]>(["Analyzing physical tactile dynamics..."]);
  const [repeatPattern, setRepeatPattern] = useState<number[] | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);
  const loadingIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const recognitionRef = useRef<any>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Smooth auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
      if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
      stopVibration();
      abortRef.current?.abort();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  // Rotate loading messages smoothly
  useEffect(() => {
    if (isLoading) {
      setLoadingMsgIndex(0);
      loadingIntervalRef.current = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % activeLoadingMsgs.length);
      }, 1400);
    } else {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    }
    return () => {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    };
  }, [isLoading, activeLoadingMsgs]);

  const executeAction = useCallback(
    (action: ActionCommand) => {
      if (action.type === "play" && action.pattern) {
        stopVibration();
        if (repeatIntervalRef.current) {
          clearInterval(repeatIntervalRef.current);
          repeatIntervalRef.current = undefined;
        }
        setRepeatPattern(null);
        if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
        triggerCustom(action.pattern);
        setPlayingPattern("ai-action");
        const dur = action.pattern.reduce((a, b) => a + b, 0);
        playTimeoutRef.current = setTimeout(() => setPlayingPattern(null), dur + 50);
      } else if (action.type === "stop") {
        stopVibration();
        if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
        if (repeatIntervalRef.current) {
          clearInterval(repeatIntervalRef.current);
          repeatIntervalRef.current = undefined;
        }
        setPlayingPattern(null);
        setRepeatPattern(null);
      } else if (action.type === "repeat" && action.pattern) {
        stopVibration();
        if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
        const pat = action.pattern;
        setRepeatPattern(pat);
        triggerCustom(pat);
        setPlayingPattern("ai-repeat");
        const dur = pat.reduce((a, b) => a + b, 0);
        repeatIntervalRef.current = setInterval(() => {
          triggerCustom(pat);
        }, dur + 120);
      } else if (action.type === "editor" && action.pattern) {
        window.dispatchEvent(new CustomEvent("load-pattern-to-editor", { detail: { pattern: action.pattern } }));
        window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "builder" } }));
        trigger("success" as any);
      } else if (action.type === "playground" && action.pattern) {
        saveCustomPresetToPlayground({
          name: action.name || "AI Preset",
          pattern: action.pattern,
          description: action.description || "Generated by TrueHaptics AI",
        });
        trigger("success" as any);
        toast.success(`Saved "${action.name || "Preset"}" to Playground!`, {
          action: {
            label: "View in Playground",
            onClick: () => {
              window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "playground" } }));
            },
          },
        });
      }
    },
    [trigger]
  );

  const stopRepeat = useCallback(() => {
    stopVibration();
    if (repeatIntervalRef.current) {
      clearInterval(repeatIntervalRef.current);
      repeatIntervalRef.current = undefined;
    }
    if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
    setPlayingPattern(null);
    setRepeatPattern(null);
  }, []);

  // Voice input handling with standard Web Speech API (no audio-locking stream conflicts)
  const toggleVoiceInput = useCallback(() => {
    const SpeechRecognitionClass =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setVoiceError("Voice input is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
      return;
    }

    setVoiceError(null);

    try {
      const recognition = new SpeechRecognitionClass();
      // Continuous = false is vital for cross-platform reliability on mobile Android and Safari
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.lang = typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceError(null);
      };

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setInput(transcript);
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 96) + "px";
          }
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        const err = event.error;
        if (err === "not-allowed" || err === "service-not-allowed") {
          setVoiceError("Microphone access was denied. Please allow microphone permissions in your browser.");
        } else if (err === "no-speech") {
          setVoiceError("No speech detected. Tap microphone and speak again.");
        } else if (err === "audio-capture") {
          setVoiceError("Microphone hardware was unavailable.");
        } else if (err === "network") {
          setVoiceError("Speech recognition network error occurred.");
        } else {
          setVoiceError("Voice input stopped. Please try again.");
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      trigger("click" as any);
    } catch {
      setIsListening(false);
      setVoiceError("Could not initialize voice recognition.");
    }
  }, [isListening, trigger]);

  // Auto-resize textarea
  const resizeTextarea = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const maxH = 96;
    el.style.height = Math.min(el.scrollHeight, maxH) + "px";
  }, []);

  const handleSendMessage = useCallback(
    async (overrideText?: string) => {
      const text = (overrideText !== undefined ? overrideText : input).trim();
      if (!text || isLoading) return;

      trigger("click" as any);
      setActiveLoadingMsgs(getUniqueLoadingMessages(text));

      const userMsg: Message = { id: `msg-${++msgId}`, role: "user", content: text };
      const assistantMsgId = `msg-${++msgId}`;
      const placeholderAssistant: Message = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        isStreaming: true,
      };

      setMessages((prev) => {
        const next = [...prev, userMsg, placeholderAssistant];
        saveStoredMessages(next);
        return next;
      });

      setInput("");
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const conversationHistory = [
        ...messages.filter((m) => !m.isStreaming && m.content).map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: text },
      ];

      try {
        const finalContent = await streamLocalChat(conversationHistory, {
          signal: controller.signal,
          onChunk: (_delta, fullText) => {
            const streamingPatterns = extractPatterns(fullText);
            const streamingChoices = extractChoiceSlots(fullText);

            setMessages((prev) => {
              return prev.map((m) =>
                m.id === assistantMsgId
                  ? {
                      ...m,
                      content: fullText,
                      patterns: streamingPatterns.length > 0 ? streamingPatterns : m.patterns,
                      choiceSlots: streamingChoices.length > 0 ? streamingChoices : m.choiceSlots,
                      isStreaming: true,
                    }
                  : m
              );
            });
          },
        });

        const patterns = extractPatterns(finalContent);
        const actions = extractActions(finalContent, patterns);
        const choiceSlots = extractChoiceSlots(finalContent);

        setMessages((prev) => {
          const next = prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: finalContent,
                  patterns,
                  actions,
                  choiceSlots,
                  isStreaming: false,
                }
              : m
          );
          saveStoredMessages(next);
          return next;
        });

        // Auto-execute play or action
        for (const action of actions) {
          executeAction(action);
        }
        trigger("success" as any);
      } catch (e: any) {
        if (e.name === "AbortError") return;
        setMessages((prev) => {
          const next = prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: `Failed to synthesize haptic response: ${e.message || "Unknown error occurred."}`,
                  isStreaming: false,
                }
              : m
          );
          saveStoredMessages(next);
          return next;
        });
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, trigger, messages, executeAction]
  );

  const handlePlay = useCallback(
    (patternKey: string, pattern: number[]) => {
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
    },
    [playingPattern]
  );

  const handleCopy = useCallback(
    (patternKey: string, pattern: number[]) => {
      navigator.clipboard.writeText(`navigator.vibrate([${pattern.join(", ")}])`);
      trigger("success" as any);
      setCopiedPattern(patternKey);
      setTimeout(() => setCopiedPattern(null), 2000);
    },
    [trigger]
  );

  const handleCopyCode = useCallback(
    (codeKey: string, code: string) => {
      navigator.clipboard.writeText(code);
      trigger("success" as any);
      setCopiedCodeId(codeKey);
      setTimeout(() => setCopiedCodeId((current) => (current === codeKey ? null : current)), 2000);
    },
    [trigger]
  );

  const handleSendToEditor = useCallback(
    (pattern: number[]) => {
      window.dispatchEvent(new CustomEvent("load-pattern-to-editor", { detail: { pattern } }));
      window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "builder" } }));
      trigger("success" as any);
    },
    [trigger]
  );

  const handleAddToPlayground = useCallback(
    (p: PatternResult) => {
      saveCustomPresetToPlayground({
        name: p.name,
        pattern: p.pattern,
        description: p.description,
      });
      trigger("success" as any);
      toast.success(`Added "${p.name}" to Playground!`, {
        action: {
          label: "View in Playground",
          onClick: () => {
            window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "playground" } }));
          },
        },
      });
    },
    [trigger]
  );

  const handleExportJSON = useCallback(
    (p: PatternResult) => {
      const data = JSON.stringify(
        {
          name: p.name,
          description: p.description,
          pattern: p.pattern,
          exportedAt: new Date().toISOString(),
          format: "truehaptics-v1",
        },
        null,
        2
      );
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
      a.click();
      URL.revokeObjectURL(url);
      trigger("success" as any);
      toast.success(`Exported "${p.name}" as JSON!`);
    },
    [trigger]
  );

  const handlePlaySuite = useCallback((suitePatterns: PatternResult[]) => {
    stopVibration();
    if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
    let cumulativeDelay = 0;
    suitePatterns.forEach((p, idx) => {
      const patDuration = p.pattern.reduce((a, b) => a + b, 0);
      setTimeout(() => {
        triggerCustom(p.pattern);
        setPlayingPattern(`suite-${idx}`);
        setTimeout(() => setPlayingPattern(null), patDuration);
      }, cumulativeDelay);
      cumulativeDelay += patDuration + 200;
    });
    toast.info(`Playing sequence of ${suitePatterns.length} tactile patterns...`);
  }, []);

  const renderSlotIcon = (icon?: string) => {
    switch (icon) {
      case "car":
        return <Car className="w-3 h-3 text-primary" />;
      case "heart":
        return <Heart className="w-3 h-3 text-rose-500" />;
      case "flame":
        return <Flame className="w-3 h-3 text-amber-500" />;
      case "zap":
        return <Zap className="w-3 h-3 text-primary" />;
      case "repeat":
        return <Repeat className="w-3 h-3 text-primary" />;
      case "plus":
        return <Plus className="w-3 h-3 text-primary" />;
      case "code":
        return <Code2 className="w-3 h-3 text-primary" />;
      case "play":
        return <Play className="w-3 h-3 text-primary" />;
      case "volume":
        return <Volume2 className="w-3 h-3 text-primary" />;
      case "activity":
        return <Activity className="w-3 h-3 text-primary" />;
      default:
        return <Sparkles className="w-3 h-3 text-primary" />;
    }
  };

  const renderPatternCard = (p: PatternResult, messageId: string, pi: number) => {
    if (!p || !Array.isArray(p.pattern) || p.pattern.length === 0) return null;
    const patKey = `${messageId}-${pi}`;
    const isPlaying = playingPattern === patKey || playingPattern === `suite-${pi}`;
    const isCopied = copiedPattern === patKey;
    const duration = p.pattern.reduce((a, b) => a + b, 0);
    const maxVal = Math.max(...p.pattern, 1);

    return (
      <div
        key={pi}
        className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-sm transition-all hover:border-primary/40"
      >
        <div className="p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-heading font-semibold text-xs text-foreground flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full transition-all ${
                  isPlaying ? "bg-primary animate-ping" : "bg-primary/50"
                }`}
              />
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              {p.name}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary font-mono text-muted-foreground font-medium">
                {duration}ms
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 font-mono text-primary font-medium">
                {p.pattern.length} segs
              </span>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground mb-2.5 leading-relaxed">{p.description}</p>

          {/* Interactive Waveform View with Scrubber */}
          <div className="relative rounded-lg overflow-hidden bg-secondary/30 p-1 mb-2.5 border border-border/40">
            <svg
              width="100%"
              height={26}
              viewBox={`0 0 ${Math.max(duration, 1)} 26`}
              preserveAspectRatio="none"
              className="rounded overflow-hidden"
            >
              <rect width={Math.max(duration, 1)} height={26} fill="hsl(var(--secondary))" opacity="0.3" rx="3" />
              {(() => {
                let x = 0;
                return p.pattern.map((val, i) => {
                  const isVib = i % 2 === 0;
                  const barH = isVib ? Math.max(3, (val / maxVal) * 20) : 0;
                  const rect = isVib ? (
                    <rect
                      key={i}
                      x={x}
                      y={26 - barH - 2}
                      width={Math.max(val, 1)}
                      height={barH}
                      rx={1.5}
                      fill="hsl(var(--primary))"
                      opacity={isPlaying ? 1 : 0.75}
                    />
                  ) : null;
                  x += val;
                  return rect;
                });
              })()}
            </svg>

            {/* Animated Playhead Scrubber when playing */}
            {isPlaying && (
              <div
                className="absolute top-0 bottom-0 w-1 bg-primary shadow-[0_0_8px_hsl(var(--primary))] pointer-events-none"
                style={{
                  animation: `waveformPlayhead ${duration}ms linear forwards`,
                }}
              />
            )}
            <style>{`
              @keyframes waveformPlayhead {
                0% { left: 0%; opacity: 1; }
                98% { left: 100%; opacity: 1; }
                100% { left: 100%; opacity: 0; }
              }
            `}</style>
          </div>

          {/* Segment breakdown tags */}
          <div className="flex flex-wrap items-center gap-1 overflow-x-auto scrollbar-hide py-0.5">
            {p.pattern.slice(0, 8).map((val, i) => {
              const isVib = i % 2 === 0;
              return (
                <span
                  key={i}
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    isVib
                      ? "bg-primary/15 text-primary font-medium border border-primary/25"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {val}ms {isVib ? "ON" : "OFF"}
                </span>
              );
            })}
            {p.pattern.length > 8 && (
              <span className="text-[9px] text-muted-foreground font-mono">
                +{p.pattern.length - 8} more
              </span>
            )}
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex border-t border-border/40 bg-secondary/20 divide-x divide-border/40">
          <button
            onClick={() => handlePlay(patKey, p.pattern)}
            className={`flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold transition-all ${
              isPlaying ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isPlaying ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3 text-primary" />}
            {isPlaying ? "Stop" : "Play"}
          </button>

          <button
            onClick={() => {
              stopVibration();
              if (repeatPattern === p.pattern) {
                stopRepeat();
              } else {
                setRepeatPattern(p.pattern);
                triggerCustom(p.pattern);
                const dur = p.pattern.reduce((a, b) => a + b, 0);
                if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
                repeatIntervalRef.current = setInterval(() => triggerCustom(p.pattern), dur + 100);
              }
            }}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <Repeat className="w-3 h-3" />
            Loop
          </button>

          <button
            onClick={() => handleCopy(patKey, p.pattern)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            {isCopied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            {isCopied ? "Copied" : "Copy"}
          </button>

          <button
            onClick={() => handleSendToEditor(p.pattern)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowRight className="w-3 h-3" />
            Edit
          </button>

          <button
            onClick={() => handleAddToPlayground(p)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-foreground hover:text-primary transition-colors"
          >
            <Plus className="w-3 h-3 text-primary" />
            Playground
          </button>

          <button
            onClick={() => handleExportJSON(p)}
            title="Download JSON"
            className="px-2.5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <Download className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  };

  const renderMarkdownCode = useCallback(
    (messageId: string) => {
      let blockIndex = 0;

      return {
        code: ({ inline, className, children, ...props }: ComponentPropsWithoutRef<"code"> & { inline?: boolean }) => {
          const rawCode = String(children).replace(/\n$/, "");

          if (inline) {
            return (
              <code className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] text-foreground font-mono" {...props}>
                {children}
              </code>
            );
          }

          const language = className?.replace("language-", "") || "code";
          const codeKey = `${messageId}-code-${blockIndex++}`;
          const isCopied = copiedCodeId === codeKey;

          return (
            <div className="group relative my-3 overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-md">
              <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-3.5 py-2">
                <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-primary flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  {language}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(codeKey, rawCode)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-[10px] font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground active:scale-95"
                >
                  {isCopied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                  {isCopied ? "Copied" : "Copy Code"}
                </button>
              </div>
              <pre className="overflow-x-auto p-3.5 text-xs leading-relaxed text-foreground font-mono">
                <code className={className} {...props}>
                  {rawCode}
                </code>
              </pre>
            </div>
          );
        },
      };
    },
    [copiedCodeId, handleCopyCode]
  );

  const hasSpeechRecognition =
    typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-3.5 sm:px-4 py-4 space-y-4 scrollbar-hide">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-3 shadow-lg shadow-primary/20">
              <Bot className="w-7 h-7 text-primary-foreground" />
            </div>

            <p className="text-xs text-muted-foreground mb-5 max-w-[320px] leading-relaxed">
              Describe any physical vibration, sound, rhythm, or request code in plain words. Tested and played instantly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    handleSendMessage(s);
                  }}
                  className="text-left p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all active:scale-95 shadow-sm"
                >
                  <span className="text-[11px] font-heading text-foreground leading-snug">{s}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          return (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[92%] sm:max-w-[85%] ${
                  msg.role === "user"
                    ? "gradient-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2.5 shadow-md shadow-primary/10"
                    : "w-full"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="space-y-2">
                    {/* Assistant Header & Real-time Neural Activity Bar */}
                    <div className="flex items-center justify-between border-b border-border/30 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center shadow-sm">
                          <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                        </div>
                        <span className="text-[11px] font-heading font-semibold text-foreground tracking-wide">
                          TrueHaptics AI
                        </span>
                      </div>

                      {msg.isStreaming ? (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-heading font-medium text-primary">
                          <Loader2 className="w-3 h-3 animate-spin text-primary" />
                          <span>{activeLoadingMsgs[loadingMsgIndex % activeLoadingMsgs.length]}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                          <Cpu className="w-3 h-3 text-primary" />
                          Synthesized
                        </span>
                      )}
                    </div>

                    {/* Progress Shimmer during streaming */}
                    {msg.isStreaming && (
                      <div className="h-1 w-full bg-secondary rounded-full overflow-hidden relative">
                        <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-[shimmer_1.5s_infinite]" />
                        <style>{`
                          @keyframes shimmer {
                            0% { transform: translateX(-100%); }
                            100% { transform: translateX(100%); }
                          }
                        `}</style>
                      </div>
                    )}
                  </div>
                )}

                {/* Message Body */}
                {msg.role === "assistant" ? (
                  <div className="mt-2 text-sm leading-relaxed text-foreground prose prose-sm prose-neutral dark:prose-invert max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_ol]:my-1.5 [&_li]:my-0.5 [&_pre]:my-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_code]:font-mono">
                    <ReactMarkdown components={renderMarkdownCode(msg.id)}>
                      {removeTechnicalBlocks(msg.content) || (msg.isStreaming ? "" : "Tactile pattern ready:")}
                    </ReactMarkdown>

                    {/* High-tech streaming blinking cursor */}
                    {msg.isStreaming && (
                      <span className="inline-block w-1.5 h-3.5 bg-primary ml-1 rounded-sm animate-pulse align-middle" />
                    )}
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content || ""}</p>
                )}

                {/* Pre-allocated Waveform Skeleton during streaming when a pattern is being synthesized */}
                {msg.isStreaming && (!msg.patterns || msg.patterns.length === 0) && (msg.content.includes("```json") || msg.content.includes('"pattern"')) && (
                  <div className="mt-3 rounded-2xl border border-primary/20 bg-card/60 p-3.5 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
                        <span className="text-[11px] font-heading font-medium text-muted-foreground">
                          Calibrating tactile envelope...
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-primary/70">Computing</span>
                    </div>
                    <div className="flex items-center justify-between gap-1 h-7 px-2 rounded-lg bg-secondary/40 border border-border/30">
                      {[25, 45, 75, 90, 60, 40, 70, 85, 50, 30, 65, 80, 40, 20].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full bg-primary/40 animate-pulse"
                          style={{
                            height: `${Math.max(6, h * 0.22)}px`,
                            animationDelay: `${(i * 0.08).toFixed(2)}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Multiple Pattern Suite Header & Cards */}
                {msg.patterns && msg.patterns.length > 0 && (
                  <div className="mt-3 space-y-2.5">
                    {msg.patterns.length > 1 && (
                      <div className="flex items-center justify-between px-1 mb-1">
                        <span className="text-[11px] font-heading font-semibold text-foreground flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-primary" />
                          Tactile Suite ({msg.patterns.length} Presets)
                        </span>
                        <button
                          onClick={() => handlePlaySuite(msg.patterns!)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-primary/30 bg-primary/10 text-primary text-[10px] font-heading font-semibold hover:bg-primary/20 active:scale-95 transition-all"
                        >
                          <Play className="w-3 h-3" />
                          Play All
                        </button>
                      </div>
                    )}
                    {msg.patterns.map((p, pi) => renderPatternCard(p, msg.id, pi))}
                  </div>
                )}

                {/* Interactive Choice / Question Slots (Strictly vector icons, zero emojis) */}
                {msg.choiceSlots && msg.choiceSlots.length > 0 && !msg.isStreaming && (
                  <div className="mt-3.5 pt-2.5 border-t border-border/40">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-heading font-semibold uppercase tracking-wider text-muted-foreground">
                        Suggested Actions & Variations
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.choiceSlots.map((slot, si) => (
                        <button
                          key={si}
                          onClick={() => {
                            handleSendMessage(slot.actionPrompt);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card hover:bg-primary/10 hover:border-primary/50 px-3 py-1.5 text-[11px] font-heading font-medium text-foreground transition-all active:scale-95 shadow-sm"
                        >
                          {renderSlotIcon(slot.icon)}
                          <span>{slot.label}</span>
                          <ArrowRight className="w-2.5 h-2.5 text-primary opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* Repeat indicator */}
      {repeatPattern && (
        <div className="flex items-center justify-between px-4 py-2 border-t border-border/30 bg-primary/5 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Repeat className="w-3.5 h-3.5 text-primary animate-spin" />
            <span className="text-[11px] font-heading font-semibold text-primary">Repeating pattern</span>
          </div>
          <button
            onClick={stopRepeat}
            className="text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg border border-border active:scale-95 transition-transform"
          >
            Stop
          </button>
        </div>
      )}

      {/* Voice Recognition Active Tray */}
      {isListening && (
        <div className="border-t border-border/30 bg-primary/5 px-4 py-3 flex-shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Mic className="h-3.5 w-3.5 text-primary animate-pulse" />
                <span className="text-[11px] font-heading font-semibold text-primary">
                  Listening... speak naturally
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                {input.trim() || "Your voice transcript will appear here in real time."}
              </p>
            </div>

            <button
              onClick={toggleVoiceInput}
              className="rounded-lg border border-border bg-background px-2.5 py-1 text-[10px] font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground active:scale-95"
            >
              <span className="inline-flex items-center gap-1">
                <MicOff className="h-3 w-3" />
                Stop
              </span>
            </button>
          </div>

          {/* Smooth CSS Voice Waveform Bars without hardware audio-stream lock */}
          <div className="mt-2.5 flex h-8 items-end gap-1 rounded-xl border border-border/50 bg-background/70 px-2 py-1.5">
            {[40, 70, 95, 60, 35, 80, 100, 75, 45, 90, 65, 30, 85, 95, 55, 35].map((h, index) => (
              <div
                key={index}
                className="flex-1 rounded-full bg-primary/80"
                style={{
                  height: `${h}%`,
                  animation: `voiceBarPulse 0.6s ease-in-out ${(index * 0.05).toFixed(2)}s infinite alternate`,
                }}
              />
            ))}
            <style>{`
              @keyframes voiceBarPulse {
                0% { height: 20%; opacity: 0.4; }
                100% { height: 95%; opacity: 1; }
              }
            `}</style>
          </div>
        </div>
      )}

      {/* Voice Recognition Error Alert */}
      {voiceError && !isListening && (
        <div className="border-t border-border/30 px-4 py-2 bg-destructive/10 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-destructive" />
            <p className="text-[11px] text-destructive font-medium">{voiceError}</p>
          </div>
          <button
            onClick={() => setVoiceError(null)}
            className="text-[10px] text-muted-foreground hover:text-foreground font-mono"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Input Tray */}
      <div className="border-t border-border/50 p-3 glass flex-shrink-0">
        <div className="flex items-end gap-2">
          <div className="flex-1 flex items-end rounded-xl border border-border bg-card overflow-hidden focus-within:border-primary/50 transition-colors">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                resizeTextarea();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Describe any haptic, sound, or code..."
              rows={1}
              className="flex-1 min-h-[40px] max-h-[96px] px-3 py-2.5 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none font-body resize-none scrollbar-hide"
              style={{ lineHeight: "1.4" }}
            />
            {hasSpeechRecognition && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={isListening ? "Stop voice input" : "Start voice input"}
                className={`h-10 w-10 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isListening ? "text-destructive" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isListening ? (
                  <div className="flex items-center gap-[2px] h-4">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-[2.5px] rounded-full bg-destructive animate-pulse"
                        style={{
                          height: `${10 + (i % 2) * 6}px`,
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
          <button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || isLoading}
            data-ai-send
            className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center disabled:opacity-50 flex-shrink-0 active:scale-90 transition-transform"
          >
            <Send className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}