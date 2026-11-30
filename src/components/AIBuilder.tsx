import { useState, useRef, useEffect, useCallback, type ComponentPropsWithoutRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  StopCircle,
  Mic,
  MicOff,
  Plus,
  Sparkles,
  Zap,
  Sliders,
  Layers,
  Code2,
  Activity,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { Button } from "@/components/ui/button";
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
  if (isGreeting) return ["Thinking...", "Formulating tactile response..."];
  const isCode = /code|snippet|implement|javascript|typescript|navigator\.vibrate|flutter|swift|kotlin/.test(lower);
  if (isCode) return ["Analyzing framework APIs...", "Structuring production code...", "Optimizing motor timings..."];
  const isPlay = /play|start|run|execute|test|try/.test(lower);
  if (isPlay) return ["Preparing pattern...", "Initializing tactile pulse..."];
  const isStop = /stop|pause|end|halt/.test(lower);
  if (isStop) return ["Stopping vibration..."];
  const isBuild = /create|make|build|generate|design|craft/.test(lower);
  if (isBuild)
    return [
      "Deconstructing acoustic & physical dynamics...",
      "Calculating millisecond duty cycles...",
      "Synthesizing haptic envelope...",
      "Calibrating motor cadence...",
    ];
  const isModify = /change|modify|edit|adjust|longer|shorter|faster|slower|reverse|combine|mix|morph/.test(lower);
  if (isModify)
    return ["Refining previous pattern...", "Scaling pulse intervals...", "Applying frequency adjustment..."];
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
  const [voiceLevels, setVoiceLevels] = useState<number[]>(() => Array.from({ length: 20 }, () => 0.16));
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);
  const loadingIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const recognitionRef = useRef<any>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number>();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const stopVoiceVisualizer = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = undefined;
    }

    analyserRef.current?.disconnect();
    analyserRef.current = null;

    if (audioContextRef.current) {
      void audioContextRef.current.close().catch(() => undefined);
      audioContextRef.current = null;
    }

    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    mediaStreamRef.current = null;
    setVoiceLevels(Array.from({ length: 20 }, () => 0.16));
  }, []);

  const startVoiceVisualizer = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });

    mediaStreamRef.current = stream;

    const AudioContextCtor = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextCtor) return;

    const context = new AudioContextCtor();
    const analyser = context.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    const source = context.createMediaStreamSource(stream);
    source.connect(analyser);

    audioContextRef.current = context;
    analyserRef.current = analyser;

    const frequencyData = new Uint8Array(analyser.frequencyBinCount);
    const sample = () => {
      if (!analyserRef.current) return;

      analyserRef.current.getByteFrequencyData(frequencyData);
      const bucketSize = Math.max(1, Math.floor(frequencyData.length / 20));
      const nextLevels = Array.from({ length: 20 }, (_, index) => {
        const start = index * bucketSize;
        const slice = frequencyData.slice(start, start + bucketSize);
        const average = slice.reduce((sum, value) => sum + value, 0) / Math.max(slice.length, 1);
        return Math.max(0.14, average / 255);
      });

      setVoiceLevels(nextLevels);
      animationFrameRef.current = requestAnimationFrame(sample);
    };

    sample();
  }, []);

  // Auto-scroll on new messages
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
          recognitionRef.current.stop();
        } catch {}
      }
      stopVoiceVisualizer();
    };
  }, [stopVoiceVisualizer]);

  // Rotate loading messages
  useEffect(() => {
    if (isLoading && messages[messages.length - 1]?.role === "user") {
      setLoadingMsgIndex(0);
      loadingIntervalRef.current = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % activeLoadingMsgs.length);
      }, 1200);
    } else {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    }
    return () => {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    };
  }, [isLoading, messages, activeLoadingMsgs]);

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

  // Voice input
  const toggleVoiceInput = useCallback(async () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError("Voice input is not supported on this device.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      stopVoiceVisualizer();
      return;
    }

    setVoiceError(null);
    try {
      await startVoiceVisualizer();
    } catch {
      setVoiceError("Microphone access was denied.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
      if (event.results[0]?.isFinal) {
        setIsListening(false);
        stopVoiceVisualizer();
      }
    };

    recognition.onerror = () => {
      setVoiceError("Voice capture stopped. Try again.");
      setIsListening(false);
      stopVoiceVisualizer();
    };
    recognition.onend = () => {
      setIsListening(false);
      stopVoiceVisualizer();
    };
    recognition.start();
    setIsListening(true);
    trigger("click" as any);
  }, [isListening, trigger, startVoiceVisualizer, stopVoiceVisualizer]);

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
      setMessages((prev) => {
        const next = [...prev, userMsg];
        saveStoredMessages(next);
        return next;
      });
      setInput("");
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const conversationHistory = [
        ...messages.filter((m) => !m.isStreaming || m.content).map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: text },
      ];

      try {
        const finalContent = await streamLocalChat(conversationHistory, {
          signal: controller.signal,
          onChunk: (_delta, fullText) => {
            const streamingPatterns = extractPatterns(fullText);
            const streamingChoices = extractChoiceSlots(fullText);
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant") {
                return prev.map((m, i) =>
                  i === prev.length - 1
                    ? {
                        ...m,
                        content: fullText,
                        patterns: streamingPatterns.length > 0 ? streamingPatterns : m.patterns,
                        choiceSlots: streamingChoices.length > 0 ? streamingChoices : m.choiceSlots,
                        isStreaming: true,
                      }
                    : m
                );
              }
              return [
                ...prev,
                {
                  id: `msg-${++msgId}`,
                  role: "assistant",
                  content: fullText,
                  patterns: streamingPatterns,
                  choiceSlots: streamingChoices,
                  isStreaming: true,
                },
              ];
            });
          },
        });

        const patterns = extractPatterns(finalContent);
        const actions = extractActions(finalContent, patterns);
        const choiceSlots = extractChoiceSlots(finalContent);

        setMessages((prev) => {
          const last = prev[prev.length - 1];
          let next: Message[];
          if (last?.role === "assistant") {
            next = prev.map((m, i) =>
              i === prev.length - 1
                ? { ...m, content: finalContent, patterns, actions, choiceSlots, isStreaming: false }
                : m
            );
          } else {
            next = [
              ...prev,
              {
                id: `msg-${++msgId}`,
                role: "assistant",
                content: finalContent,
                patterns,
                actions,
                choiceSlots,
                isStreaming: false,
              },
            ];
          }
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
          const next = [
            ...prev,
            {
              id: `msg-${++msgId}`,
              role: "assistant",
              content: `⚠️ ${e.message || "Failed to generate haptic pattern."}`,
              isStreaming: false,
            },
          ];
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

  const renderPatternCard = (p: PatternResult, msgId: string, pi: number) => {
    if (!p || !Array.isArray(p.pattern) || p.pattern.length === 0) return null;
    const patKey = `${msgId}-${pi}`;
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
                      opacity={isPlaying ? 1 : 0.65}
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
    (msgId: string) => {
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
          const codeKey = `${msgId}-code-${blockIndex++}`;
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
    <div className="flex flex-col h-full bg-background">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-3 shadow-lg shadow-primary/20">
              <Bot className="w-7 h-7 text-primary-foreground" />
            </div>

            <p className="text-xs text-muted-foreground mb-5 max-w-[300px] leading-relaxed">
              Describe any physical vibration, sound, rhythm, or request code in plain words. Tested and played instantly.
            </p>
            <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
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
                className={`max-w-[88%] ${
                  msg.role === "user"
                    ? "gradient-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2.5 shadow-md shadow-primary/10"
                    : ""
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-5 h-5 rounded-[6px] gradient-primary flex items-center justify-center shadow-sm">
                      <Bot className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">
                      TrueHaptics AI
                    </span>
                    {msg.isStreaming && <Loader2 className="w-3 h-3 text-primary animate-spin" />}
                  </div>
                )}

                {msg.role === "assistant" ? (
                  <div className="text-sm leading-relaxed text-foreground prose prose-sm prose-neutral dark:prose-invert max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_ol]:my-1.5 [&_li]:my-0.5 [&_pre]:my-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_code]:font-mono">
                    <ReactMarkdown components={renderMarkdownCode(msg.id)}>
                      {removeTechnicalBlocks(msg.content) ||
                        (msg.patterns && msg.patterns.length > 0
                          ? "Here is your generated haptic sequence:"
                          : msg.content || "")}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content || ""}</p>
                )}

                {/* Multiple Pattern Suite Header & Cards */}
                {msg.patterns && msg.patterns.length > 0 && (
                  <div className="mt-3.5 space-y-2.5">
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

                {/* Interactive Choice / Question Slots */}
                {msg.choiceSlots && msg.choiceSlots.length > 0 && !msg.isStreaming && (
                  <div className="mt-3.5 pt-2.5 border-t border-border/40">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-3 h-3 text-primary animate-pulse" />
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card hover:bg-primary/10 hover:border-primary/50 px-3 py-1 text-[11px] font-heading font-medium text-foreground transition-all active:scale-95 shadow-sm"
                        >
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

        {/* Dedicated Thinking Canvas / State Screen */}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-card via-card/95 to-primary/5 p-4 shadow-xl shadow-primary/5 backdrop-blur-md overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between mb-3 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl gradient-primary flex items-center justify-center shadow-md shadow-primary/20">
                  <Bot className="w-4 h-4 text-primary-foreground animate-pulse" />
                </div>
                <div>
                  <span className="text-xs font-heading font-semibold text-foreground tracking-wide flex items-center gap-1.5">
                    TrueHaptics Neural AI
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  </span>
                  <p className="text-[10px] text-muted-foreground font-body">Synthesizing physical tactile profile</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-heading font-semibold text-primary">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Synthesizing</span>
              </div>
            </div>

            {/* Live Frequency Spectrum Animation */}
            <div className="flex items-center justify-center gap-1 h-10 px-4 rounded-xl bg-background/60 border border-border/40 my-3 overflow-hidden relative z-10">
              {[16, 32, 55, 75, 95, 65, 45, 80, 100, 70, 48, 28, 60, 85, 38].map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-full bg-gradient-to-t from-primary/30 to-primary"
                  style={{
                    height: `${Math.max(8, h * 0.28)}px`,
                    animation: `soundWaveBar 0.8s ease-in-out ${(i * 0.06).toFixed(2)}s infinite alternate`,
                  }}
                />
              ))}
              <style>{`
                @keyframes soundWaveBar {
                  0% { height: 6px; opacity: 0.35; }
                  100% { height: 26px; opacity: 1; }
                }
              `}</style>
            </div>

            {/* Dynamic phase message */}
            <div className="flex items-center justify-between pt-1 text-[11px] font-heading text-muted-foreground relative z-10">
              <span className="flex items-center gap-1.5 text-foreground/90 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-primary animate-spin" />
                {activeLoadingMsgs[loadingMsgIndex % activeLoadingMsgs.length]}
              </span>
              <span className="text-[10px] text-primary/70 font-mono">Instant engine</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Repeat indicator */}
      {repeatPattern && (
        <div className="flex items-center justify-between px-4 py-2 border-t border-border/30 bg-primary/5">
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

      {isListening && (
        <div className="border-t border-border/30 bg-primary/5 px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Mic className="h-3.5 w-3.5 text-primary" />
                <span className="text-[11px] font-heading font-semibold text-primary">
                  Listening… turn your voice into text
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                {input.trim() || "Speak naturally — your transcript will appear here live."}
              </p>
            </div>

            <button
              onClick={toggleVoiceInput}
              className="rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="inline-flex items-center gap-1">
                <MicOff className="h-3 w-3" />
                Stop
              </span>
            </button>
          </div>

          <div className="mt-3 flex h-10 items-end gap-1 rounded-xl border border-border/50 bg-background/70 px-2 py-2">
            {voiceLevels.map((level, index) => (
              <div
                key={`${index}-${Math.round(level * 100)}`}
                className="flex-1 rounded-full bg-primary/80 transition-[height] duration-100 ease-out"
                style={{ height: `${Math.max(18, Math.min(100, level * 100))}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {voiceError && !isListening && (
        <div className="border-t border-border/30 px-4 py-2">
          <p className="text-[11px] text-destructive">{voiceError}</p>
        </div>
      )}

      {/* Input Tray */}
      <div className="border-t border-border/50 p-3 glass flex-shrink-0">
        <div className="flex items-end gap-2">
          <div className="flex-1 flex items-end rounded-xl border border-border bg-card overflow-hidden">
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
                onClick={toggleVoiceInput}
                className={`h-10 w-10 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isListening ? "text-destructive" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isListening ? (
                  <div className="flex items-center gap-[2px] h-4">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-[3px] rounded-full bg-destructive"
                        style={{
                          animation: `voiceBar 0.6s ease-in-out ${i * 0.1}s infinite alternate`,
                          height: "4px",
                        }}
                      />
                    ))}
                    <style>{`
                      @keyframes voiceBar {
                        0% { height: 4px; }
                        100% { height: 16px; }
                      }
                    `}</style>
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
