import { useState, useRef, useEffect, useCallback, memo, type ComponentPropsWithoutRef, type ReactNode } from "react";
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
  Brain,
  ChevronDown,
  ChevronUp,
  Music,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { toast } from "sonner";
import {
  streamLocalChat,
  initializeLocalEngine,
  extractThinking,
  extractPatterns,
  extractActions,
  extractChoiceSlots,
  removeTechnicalBlocks,
  parseRequestedDurationMs,
  type PatternResult,
  type ActionCommand,
  type ChoiceSlot,
} from "@/lib/webllm";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  thinking?: string;
  isThinking?: boolean;
  promptHint?: string;
  patterns?: PatternResult[];
  actions?: ActionCommand[];
  choiceSlots?: ChoiceSlot[];
  isStreaming?: boolean;
}

interface AIBuilderProps {}

const SUGGESTIONS = [
  "Create a haptic choreography for Lovely by Billie Eilish",
  "Generate a heartbeat that gets faster",
  "Create a car engine starting vibration",
  "Create a rhythmic phonk-inspired haptic",
  "Generate a rolling thunderstorm with lightning",
  "Make a double-tap notification",
];

const AI_CHAT_STORAGE_KEY = "truehaptics_ai_chat_messages";

function loadStoredMessages(): Message[] {
  try {
    const raw = localStorage.getItem(AI_CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m): m is Message =>
          Boolean(m) &&
          typeof m === "object" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string"
      )
      .map((m) => ({ ...m, isStreaming: false, isThinking: false }));
  } catch {
    return [];
  }
}

function saveStoredMessages(messages: Message[]) {
  try {
    localStorage.setItem(AI_CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
  } catch {}
}

function formatPromptHint(text: string): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return "Analyzing request...";
  const clipped = clean.length > 32 ? `${clean.slice(0, 30)}...` : clean;
  return `Processing "${clipped}"`;
}

const READY_BADGE_LABELS = [
  "AI ready",
  "Neural online",
  "Engine primed",
  "AI getting ready",
  "Tuned",
  "Synced",
  "Crafted",
  "Active",
  "Live",
  "Calibrated",
  "Standing by",
  "Core awake",
  "Sharp",
  "Delivered",
  "Prepared",
  "Built",
  "Signal locked",
  "Complete",
  "Ready",
  "Weights warm",
  "Circuit live",
  "On device",
  "Verified",
  "Generated",
];

function getReadyBadgeLabel(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return READY_BADGE_LABELS[hash % READY_BADGE_LABELS.length];
}

const CODE_TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|default|const|let|var|function|return|async|await|if|else|for|while|class|final|private|static|void|fun|val|true|false|null|undefined|new|typeof|in|try|catch)\b|\b(?:Navigator|VibrationEffect|Vibrator|VibratorManager|Context|HapticFeedback|UIImpactFeedbackGenerator|CoreHaptics|React|useCallback|useEffect|useState|List|Int|Long|Build|navigator|window|document)\b|\b\d+(?:\.\d+)?\b)/g;

const KEYWORD_SET = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "async",
  "await",
  "if",
  "else",
  "for",
  "while",
  "class",
  "final",
  "private",
  "static",
  "void",
  "fun",
  "val",
  "true",
  "false",
  "null",
  "undefined",
  "new",
  "typeof",
  "in",
  "try",
  "catch",
]);

const TYPE_SET = new Set([
  "Navigator",
  "VibrationEffect",
  "Vibrator",
  "VibratorManager",
  "Context",
  "HapticFeedback",
  "UIImpactFeedbackGenerator",
  "CoreHaptics",
  "React",
  "useCallback",
  "useEffect",
  "useState",
  "List",
  "Int",
  "Long",
  "Build",
  "navigator",
  "window",
  "document",
]);

function highlightCode(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  CODE_TOKEN_REGEX.lastIndex = 0;
  while ((match = CODE_TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = "text-slate-100";
    if (token.startsWith("//") || token.startsWith("/*")) {
      cls = "text-slate-400 italic";
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) {
      cls = "text-emerald-400";
    } else if (/^\d/.test(token)) {
      cls = "text-amber-300";
    } else if (KEYWORD_SET.has(token)) {
      cls = "text-violet-400 font-medium";
    } else if (TYPE_SET.has(token)) {
      cls = "text-sky-400";
    }
    nodes.push(
      <span key={keyIdx++} className={cls}>
        {token}
      </span>
    );
    lastIndex = CODE_TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

const ThinkingPanel = memo(function ThinkingPanel({
  thinking,
  isThinking,
}: {
  thinking: string;
  isThinking: boolean;
}) {
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    if (isThinking) {
      setExpanded(true);
    }
  }, [isThinking]);

  if (!thinking) return null;

  return (
    <div className="mb-2.5 rounded-xl border border-primary/25 bg-secondary/35 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-secondary/50 transition-colors"
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-semibold text-primary">
          <Brain className={`w-3.5 h-3.5 ${isThinking ? "animate-pulse" : ""}`} />
          <span>{isThinking ? "Neural Reasoning (Live)" : "Reasoning Process"}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
          <span>{expanded ? "Hide" : "View"}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </span>
      </button>
      {expanded && (
        <div className="px-3 pb-2.5 pt-1 border-t border-border/30 max-h-36 overflow-y-auto text-[11px] leading-relaxed font-mono text-muted-foreground whitespace-pre-wrap">
          {thinking}
        </div>
      )}
    </div>
  );
});

const VOICE_BAR_COUNT = 16;
const IDLE_VOICE_LEVELS = Array.from({ length: VOICE_BAR_COUNT }, () => 0.08);

let msgId = 0;
const nextMsgId = () => `msg-${Date.now()}-${++msgId}`;

export default function AIBuilder(_props: AIBuilderProps = {}) {
  const { trigger } = useHaptics();
  const [messages, setMessages] = useState<Message[]>(() => loadStoredMessages());
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [playingPattern, setPlayingPattern] = useState<string | null>(null);
  const [copiedPattern, setCopiedPattern] = useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [repeatPattern, setRepeatPattern] = useState<number[] | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceLevels, setVoiceLevels] = useState<number[]>(() => IDLE_VOICE_LEVELS);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const recognitionRef = useRef<any>(null);
  const wantListeningRef = useRef(false);
  const committedTranscriptRef = useRef("");
  const restartTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioRafRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Instant, jitter-free auto-scroll only when anchored near bottom
  const scrollToBottomInstant = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el || !shouldAutoScrollRef.current) return;
    el.scrollTop = el.scrollHeight;
  }, []);

  const handleContainerScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 80;
  }, []);

  // Silently warm up local neural model inside background Web Worker
  useEffect(() => {
    if (import.meta.env.MODE === "test") return;
    void initializeLocalEngine().catch(() => undefined);
  }, []);

  const stopVoiceMeter = useCallback(() => {
    if (audioRafRef.current !== null) {
      cancelAnimationFrame(audioRafRef.current);
      audioRafRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {}
      });
      audioStreamRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        void audioContextRef.current.close();
      } catch {}
      audioContextRef.current = null;
    }
    setVoiceLevels(IDLE_VOICE_LEVELS);
  }, []);

  const startVoiceMeter = useCallback(async () => {
    if (audioStreamRef.current || !navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      if (!wantListeningRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      audioStreamRef.current = stream;
      audioContextRef.current = ctx;

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const timeData = new Uint8Array(analyser.fftSize);
      let lastUpdate = 0;

      const tick = (now: number) => {
        if (!wantListeningRef.current || !audioContextRef.current) return;
        audioRafRef.current = requestAnimationFrame(tick);

        if (now - lastUpdate < 32) return;
        lastUpdate = now;

        analyser.getByteTimeDomainData(timeData);
        let sumSq = 0;
        for (let i = 0; i < timeData.length; i++) {
          const centered = (timeData[i] - 128) / 128;
          sumSq += centered * centered;
        }
        const rms = Math.sqrt(sumSq / timeData.length);

        if (rms < 0.018) {
          setVoiceLevels((prev) => (prev.every((v) => v === 0.08) ? prev : IDLE_VOICE_LEVELS));
          return;
        }

        analyser.getByteFrequencyData(freqData);
        const usableBins = Math.min(40, freqData.length);
        const levels: number[] = [];
        for (let b = 0; b < VOICE_BAR_COUNT; b++) {
          const startBin = Math.floor((b * usableBins) / VOICE_BAR_COUNT);
          const endBin = Math.max(startBin + 1, Math.floor(((b + 1) * usableBins) / VOICE_BAR_COUNT));
          let peak = 0;
          for (let k = startBin; k < endBin; k++) {
            if (freqData[k] > peak) peak = freqData[k];
          }
          const normalized = Math.min(1, Math.max(0.08, (peak / 255) * 1.15));
          levels.push(Number(normalized.toFixed(3)));
        }
        setVoiceLevels(levels);
      };

      audioRafRef.current = requestAnimationFrame(tick);
    } catch {
      // Keep bars flat if mic analyser stream cannot be opened alongside SpeechRecognition
      setVoiceLevels(IDLE_VOICE_LEVELS);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      if (repeatIntervalRef.current) clearInterval(repeatIntervalRef.current);
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
      stopVibration();
      abortRef.current?.abort();
      wantListeningRef.current = false;
      stopVoiceMeter();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, [stopVoiceMeter]);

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

  const stopVoiceInput = useCallback(() => {
    wantListeningRef.current = false;
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = undefined;
    }
    stopVoiceMeter();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
  }, [stopVoiceMeter]);

  // Continuous voice-to-text: stays active across pauses until the user explicitly stops or sends
  const toggleVoiceInput = useCallback(() => {
    const SpeechRecognitionClass =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setVoiceError("Voice input is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (wantListeningRef.current || isListening) {
      stopVoiceInput();
      return;
    }

    setVoiceError(null);
    wantListeningRef.current = true;
    committedTranscriptRef.current = input.trim();

    const startRecognition = () => {
      if (!wantListeningRef.current) return;

      try {
        const recognition = new SpeechRecognitionClass();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;
        recognition.lang = typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US";

        recognition.onstart = () => {
          setIsListening(true);
          setVoiceError(null);
        };

        recognition.onresult = (event: any) => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            const piece = res[0]?.transcript || "";
            if (res.isFinal) {
              const trimmedPiece = piece.trim();
              if (trimmedPiece) {
                committedTranscriptRef.current = committedTranscriptRef.current
                  ? `${committedTranscriptRef.current} ${trimmedPiece}`
                  : trimmedPiece;
              }
            } else {
              interim += piece;
            }
          }

          const combined = [committedTranscriptRef.current, interim.trim()].filter(Boolean).join(" ");
          setInput(combined);
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 96) + "px";
          }
        };

        recognition.onerror = (event: any) => {
          const err = event?.error;
          if (err === "not-allowed" || err === "service-not-allowed") {
            wantListeningRef.current = false;
            setIsListening(false);
            setVoiceError("Microphone permission was denied. Please enable microphone access in browser settings.");
          } else if (err === "audio-capture") {
            wantListeningRef.current = false;
            setIsListening(false);
            setVoiceError("Microphone hardware was unavailable.");
          } else if (err === "no-speech" || err === "aborted") {
            // Keep running seamlessly when user pauses speaking
          } else if (err === "network") {
            setVoiceError("Voice recognition connection interrupted; retrying...");
          }
        };

        recognition.onend = () => {
          if (wantListeningRef.current) {
            // Auto-resume immediately so speech capture never ends until user stops it
            restartTimerRef.current = setTimeout(() => {
              if (wantListeningRef.current) {
                startRecognition();
              }
            }, 120);
          } else {
            setIsListening(false);
          }
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch {
        wantListeningRef.current = false;
        setIsListening(false);
        setVoiceError("Could not start voice recognition.");
      }
    };

    setIsListening(true);
    startRecognition();
    void startVoiceMeter();
    trigger("click" as any);
  }, [isListening, input, stopVoiceInput, startVoiceMeter, trigger]);

  // Auto-resize textarea
  const resizeTextarea = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const maxH = 96;
    el.style.height = Math.min(el.scrollHeight, maxH) + "px";
  }, []);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    setIsLoading(false);
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false, isThinking: false } : m))
    );
  }, []);

  const handleSendMessage = useCallback(
    async (overrideText?: string) => {
      const text = (overrideText !== undefined ? overrideText : input).trim();
      if (!text || isLoading) return;

      if (wantListeningRef.current) {
        stopVoiceInput();
      }
      committedTranscriptRef.current = "";
      shouldAutoScrollRef.current = true;
      trigger("click" as any);

      const userMsg: Message = { id: nextMsgId(), role: "user", content: text };
      const assistantMsgId = nextMsgId();
      const placeholderAssistant: Message = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        promptHint: formatPromptHint(text),
        isStreaming: true,
      };

      setMessages((prev) => {
        const next = [...prev, userMsg, placeholderAssistant];
        saveStoredMessages(next);
        return next;
      });

      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "40px";
      }
      setIsLoading(true);
      requestAnimationFrame(scrollToBottomInstant);

      const controller = new AbortController();
      abortRef.current = controller;

      // Build clean alternating conversation history (skip empty or error turns)
      const cleanedTurns: { role: string; content: string }[] = [];
      for (const m of messages) {
        if (m.isStreaming || !m.content || m.content.startsWith("Unable to generate response:")) continue;
        const lastTurn = cleanedTurns[cleanedTurns.length - 1];
        if (lastTurn && lastTurn.role === m.role) {
          lastTurn.content = m.content;
        } else {
          cleanedTurns.push({ role: m.role, content: m.content });
        }
      }
      if (cleanedTurns[cleanedTurns.length - 1]?.role === "user") {
        cleanedTurns.pop();
      }
      const requestedDurationMs = parseRequestedDurationMs(text);
      const conversationHistory = [...cleanedTurns, { role: "user", content: text }];

      // Batch UI updates via a ~60ms throttle to eliminate frame drops and DOM jitter
      let latestFullText = "";
      let flushTimer: ReturnType<typeof setTimeout> | null = null;

      const flushChunkToUI = () => {
        flushTimer = null;
        const snapshot = latestFullText;
        if (!snapshot) return;
        const { thinking, isThinking } = extractThinking(snapshot);
        const streamingPatterns = extractPatterns(snapshot, requestedDurationMs);
        const streamingChoices = extractChoiceSlots(snapshot);

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: snapshot,
                  thinking,
                  isThinking,
                  patterns: streamingPatterns.length > 0 ? streamingPatterns : m.patterns,
                  choiceSlots: streamingChoices.length > 0 ? streamingChoices : m.choiceSlots,
                  isStreaming: true,
                }
              : m
          )
        );
        requestAnimationFrame(scrollToBottomInstant);
      };

      try {
        const finalContent = await streamLocalChat(conversationHistory, {
          signal: controller.signal,
          onProgress: (p) => {
            if (!latestFullText && p.text) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId && m.isStreaming ? { ...m, promptHint: p.text } : m
                )
              );
            }
          },
          onChunk: (_delta, fullText) => {
            latestFullText = fullText;
            if (!flushTimer) {
              flushTimer = setTimeout(flushChunkToUI, 60);
            }
          },
        });

        if (flushTimer) {
          clearTimeout(flushTimer);
          flushTimer = null;
        }

        const { thinking } = extractThinking(finalContent);
        const patterns = extractPatterns(finalContent, requestedDurationMs);
        const actions = extractActions(finalContent, patterns);
        const choiceSlots = extractChoiceSlots(finalContent);

        setMessages((prev) => {
          const next = prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: finalContent,
                  thinking,
                  isThinking: false,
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

        requestAnimationFrame(scrollToBottomInstant);

        for (const action of actions) {
          executeAction(action);
        }
        trigger("success" as any);
      } catch (e: any) {
        if (flushTimer) {
          clearTimeout(flushTimer);
          flushTimer = null;
        }
        if (e?.name === "AbortError") return;
        const errMessage =
          typeof e === "string" ? e : e?.message || String(e || "Unknown error occurred.");
        setMessages((prev) => {
          const next = prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: `Unable to generate response: ${errMessage}`,
                  isThinking: false,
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
    [input, isLoading, trigger, messages, executeAction, stopVoiceInput, scrollToBottomInstant]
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
        return <Car className="w-3.5 h-3.5 text-primary" />;
      case "heart":
        return <Heart className="w-3.5 h-3.5 text-rose-500" />;
      case "flame":
        return <Flame className="w-3.5 h-3.5 text-amber-500" />;
      case "zap":
        return <Zap className="w-3.5 h-3.5 text-primary" />;
      case "repeat":
        return <Repeat className="w-3.5 h-3.5 text-primary" />;
      case "code":
        return <Code2 className="w-3.5 h-3.5 text-sky-400" />;
      case "play":
        return <Play className="w-3.5 h-3.5 text-primary" />;
      case "volume":
        return <Volume2 className="w-3.5 h-3.5 text-primary" />;
      case "activity":
        return <Activity className="w-3.5 h-3.5 text-primary" />;
      case "music":
        return <Music className="w-3.5 h-3.5 text-violet-400" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-primary" />;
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
        className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-sm transition-colors hover:border-primary/40"
      >
        <div className="p-3 sm:p-3.5">
          <div className="flex items-start justify-between gap-2 mb-1.5 min-w-0">
            <span className="font-heading font-semibold text-xs text-foreground flex items-center gap-1.5 flex-1 min-w-0">
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  isPlaying ? "bg-primary animate-ping" : "bg-primary/60"
                }`}
              />
              <Activity className="w-3.5 h-3.5 text-primary flex-shrink-0" />
              <span className="truncate">{p.name}</span>
            </span>
            <div className="flex items-center gap-1 flex-shrink-0">
              {p.category && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/80 font-heading text-foreground/80 font-medium capitalize">
                  {p.category}
                </span>
              )}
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
          <div className="relative rounded-xl overflow-hidden bg-secondary/35 p-1.5 mb-2.5 border border-border/40">
            <svg
              width="100%"
              height={28}
              viewBox={`0 0 ${Math.max(duration, 1)} 28`}
              preserveAspectRatio="none"
              className="rounded overflow-hidden block"
            >
              <rect width={Math.max(duration, 1)} height={28} fill="hsl(var(--secondary))" opacity="0.3" rx="3" />
              {(() => {
                let x = 0;
                return p.pattern.map((val, i) => {
                  const isVib = i % 2 === 0;
                  const barH = isVib ? Math.max(3, (val / maxVal) * 22) : 0;
                  const rect = isVib ? (
                    <rect
                      key={i}
                      x={x}
                      y={28 - barH - 2}
                      width={Math.max(val, 1)}
                      height={barH}
                      rx={1.5}
                      fill="hsl(var(--primary))"
                      opacity={isPlaying ? 1 : 0.8}
                    />
                  ) : null;
                  x += val;
                  return rect;
                });
              })()}
            </svg>

            {isPlaying && (
              <div
                className="absolute top-0 bottom-0 w-1 bg-primary shadow-[0_0_8px_hsl(var(--primary))] pointer-events-none"
                style={{
                  animation: `waveformPlayhead ${duration}ms linear forwards`,
                }}
              />
            )}
          </div>

          {/* Segment breakdown tags (bounded height for long multi-phrase patterns) */}
          <div className="flex flex-wrap items-center gap-1 max-h-20 overflow-y-auto scrollbar-hide py-0.5">
            {p.pattern.slice(0, 24).map((val, i) => {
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
            {p.pattern.length > 24 && (
              <span className="text-[9px] text-muted-foreground font-mono px-1">
                +{p.pattern.length - 24} more
              </span>
            )}
          </div>
        </div>

        {/* Mobile-Friendly Action Toolbar */}
        <div className="grid grid-cols-5 border-t border-border/40 bg-secondary/20 divide-x divide-border/40">
          <button
            onClick={() => handlePlay(patKey, p.pattern)}
            className={`flex items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold transition-colors ${
              isPlaying ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isPlaying ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3 text-primary" />}
            <span>{isPlaying ? "Stop" : "Play"}</span>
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
            className="flex items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <Repeat className="w-3 h-3" />
            <span>Loop</span>
          </button>

          <button
            onClick={() => handleCopy(patKey, p.pattern)}
            className="flex items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            {isCopied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            <span>{isCopied ? "Copied" : "Copy"}</span>
          </button>

          <button
            onClick={() => handleSendToEditor(p.pattern)}
            className="flex items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowRight className="w-3 h-3" />
            <span>Edit</span>
          </button>

          <button
            onClick={() => handleExportJSON(p)}
            title="Download JSON"
            className="flex items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <Download className="w-3 h-3" />
            <span className="hidden sm:inline">JSON</span>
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
              <code className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] text-primary font-mono" {...props}>
                {children}
              </code>
            );
          }

          const language = className?.replace("language-", "") || "code";
          const codeKey = `${messageId}-code-${blockIndex++}`;
          const isCopied = copiedCodeId === codeKey;
          const lineCount = rawCode.split("\n").length;

          return (
            <div className="group relative my-3 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#111827] px-3.5 py-2">
                <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-violet-400" />
                  <span>{language}</span>
                  <span className="text-[9px] font-mono text-slate-400 lowercase tracking-normal">
                    ({lineCount} lines)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(codeKey, rawCode)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[10px] font-heading font-semibold text-slate-200 transition-colors hover:bg-slate-700 active:scale-95"
                >
                  {isCopied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3 text-slate-300" />}
                  {isCopied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="overflow-x-auto p-3.5 text-[11px] sm:text-xs leading-relaxed text-slate-100 font-mono">
                <code className={className} {...props}>
                  {highlightCode(rawCode)}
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
      {/* Shared static keyframes (never recreated per message/token) */}
      <style>{`
        @keyframes aiShimmerBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes waveformPlayhead {
          0% { left: 0%; opacity: 1; }
          98% { left: 100%; opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes voiceBarPulse {
          0% { transform: scaleY(0.25); opacity: 0.45; }
          100% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>

      {/* Messages Scroll Area */}
      <div
        ref={scrollContainerRef}
        onScroll={handleContainerScroll}
        className="flex-1 overflow-y-auto px-3.5 sm:px-4 py-4 space-y-4 scrollbar-hide"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-3 shadow-lg shadow-primary/20">
              <Bot className="w-7 h-7 text-primary-foreground" />
            </div>

            <p className="text-xs text-muted-foreground mb-5 max-w-[320px] leading-relaxed">
              Describe any physical vibration, song, rhythm, or question in plain words. Powered by local neural AI.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    handleSendMessage(s);
                  }}
                  className="text-left p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors active:scale-[0.98] shadow-sm"
                >
                  <span className="text-[11px] font-heading text-foreground leading-snug">{s}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const visibleProse = removeTechnicalBlocks(msg.content);

          return (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[94%] sm:max-w-[85%] ${
                  msg.role === "user"
                    ? "gradient-primary text-primary-foreground rounded-2xl rounded-br-md px-3.5 py-2.5 shadow-md shadow-primary/10"
                    : "w-full"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="space-y-2">
                    {/* Assistant Header & Dynamic Activity Status */}
                    <div className="flex items-center justify-between border-b border-border/30 pb-2 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center shadow-sm flex-shrink-0">
                          <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                        </div>
                        <span className="text-[11px] font-heading font-semibold text-foreground tracking-wide truncate">
                          TrueHaptics AI
                        </span>
                      </div>

                      {msg.isStreaming ? (
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-heading font-medium text-primary max-w-[65%]">
                          <Loader2 className="w-3 h-3 animate-spin text-primary flex-shrink-0" />
                          <span className="truncate">
                            {msg.isThinking
                              ? "Reasoning..."
                              : visibleProse
                              ? "Writing response..."
                              : msg.promptHint || "Initializing..."}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1 flex-shrink-0">
                          <Cpu className="w-3 h-3 text-primary" />
                          {getReadyBadgeLabel(msg.id)}
                        </span>
                      )}
                    </div>

                    {/* GPU-accelerated progress shimmer during streaming */}
                    {msg.isStreaming && (
                      <div className="h-1 w-full bg-secondary rounded-full overflow-hidden relative">
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent will-change-transform"
                          style={{ animation: "aiShimmerBar 1.4s infinite linear" }}
                        />
                      </div>
                    )}

                    {/* Live Neural Thinking Panel (shows real model thoughts!) */}
                    {msg.thinking && <ThinkingPanel thinking={msg.thinking} isThinking={Boolean(msg.isThinking)} />}
                  </div>
                )}

                {/* Message Body */}
                {msg.role === "assistant" ? (
                  !(
                    msg.patterns &&
                    msg.patterns.length > 0 &&
                    visibleProse &&
                    visibleProse.trim() === msg.patterns[0].description.trim()
                  ) &&
                  (visibleProse || (msg.isStreaming && !msg.isThinking)) ? (
                    <div className="mt-2 text-[13px] sm:text-sm leading-relaxed text-foreground prose prose-sm prose-neutral dark:prose-invert max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_ol]:my-1.5 [&_li]:my-0.5 [&_pre]:my-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_code]:font-mono">
                      <ReactMarkdown components={renderMarkdownCode(msg.id)}>
                        {visibleProse}
                      </ReactMarkdown>

                      {msg.isStreaming && !msg.isThinking && visibleProse && (
                        <span className="inline-block w-1.5 h-3.5 bg-primary ml-1 rounded-sm animate-pulse align-middle" />
                      )}
                    </div>
                  ) : null
                ) : (
                  <p className="text-[13px] sm:text-sm leading-relaxed whitespace-pre-wrap">{msg.content || ""}</p>
                )}

                {/* Waveform Skeleton when model is emitting JSON pattern block */}
                {msg.isStreaming &&
                  (!msg.patterns || msg.patterns.length === 0) &&
                  (msg.content.includes("```json") || msg.content.includes('"pattern"')) && (
                    <div className="mt-3 rounded-2xl border border-primary/20 bg-card/60 p-3.5 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
                          <span className="text-[11px] font-heading font-medium text-muted-foreground">
                            Building waveform timeline...
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-primary/70">Parsing</span>
                      </div>
                      <div className="flex items-center justify-between gap-1 h-7 px-2 rounded-lg bg-secondary/40 border border-border/30">
                        {[25, 45, 75, 90, 60, 40, 70, 85, 50, 30, 65, 80, 40, 20].map((h, i) => (
                          <div
                            key={i}
                            className="w-1 rounded-full bg-primary/40"
                            style={{ height: `${Math.max(6, h * 0.22)}px` }}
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
                          Tactile Suite ({msg.patterns.length} Sequences)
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

                {/* Interactive Choice Slots */}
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card hover:bg-primary/10 hover:border-primary/50 px-3 py-1.5 text-[11px] font-heading font-medium text-foreground transition-colors active:scale-95 shadow-sm"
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

      {/* Continuous Voice Recognition Tray */}
      {isListening && (
        <div className="border-t border-border/30 bg-primary/5 px-4 py-3 flex-shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Mic className="h-3.5 w-3.5 text-primary animate-pulse shrink-0" />
                <span className="text-[11px] font-heading font-semibold text-primary truncate">
                  Listening. Tap stop when finished.
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground truncate">
                {input.trim() || "Speak naturally — recording stays active until you stop it."}
              </p>
            </div>

            <button
              onClick={stopVoiceInput}
              className="shrink-0 rounded-lg border border-destructive/40 bg-destructive/10 px-2.5 py-1 text-[10px] font-heading font-semibold text-destructive transition-colors hover:bg-destructive/20 active:scale-95"
            >
              <span className="inline-flex items-center gap-1">
                <MicOff className="h-3 w-3" />
                Stop Mic
              </span>
            </button>
          </div>

          <div className="mt-2.5 flex h-7 items-center gap-1 rounded-xl border border-border/50 bg-background/70 px-2 py-1">
            {voiceLevels.map((level, index) => (
              <div
                key={index}
                className="flex-1 h-full rounded-full bg-primary/80 origin-center transition-transform duration-75 will-change-transform"
                style={{
                  transform: `scaleY(${level})`,
                }}
              />
            ))}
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
                if (!isListening) {
                  committedTranscriptRef.current = e.target.value;
                }
                resizeTextarea();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Describe any haptic or sound"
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
                  <MicOff className="w-4 h-4 animate-pulse" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
          {isLoading ? (
            <button
              type="button"
              onClick={stopGeneration}
              title="Stop generating"
              className="h-10 w-10 rounded-xl border border-destructive/40 bg-destructive/10 text-destructive flex items-center justify-center flex-shrink-0 active:scale-90 transition-transform"
            >
              <Square className="w-4 h-4 fill-current" />
            </button>
          ) : (
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim()}
              data-ai-send
              className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center disabled:opacity-50 flex-shrink-0 active:scale-90 transition-transform"
            >
              <Send className="w-4 h-4 text-primary-foreground" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
