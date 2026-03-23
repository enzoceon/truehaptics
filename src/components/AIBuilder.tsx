import { useState, useRef, useEffect, useCallback, type ComponentPropsWithoutRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, Play, Square, Copy, Check, ArrowRight, Loader2, LogIn, Repeat, Download, StopCircle, Mic, MicOff, Plus, Music, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useHaptics } from "@/hooks/useHaptics";
import { triggerCustom, stopVibration } from "@/lib/haptics";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

interface PatternResult {
  name: string;
  description: string;
  pattern: number[];
}

interface ActionCommand {
  type: "play" | "stop" | "repeat" | "editor" | "export";
  pattern?: number[];
  name?: string;
  description?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  patterns?: PatternResult[];
  actions?: ActionCommand[];
  isStreaming?: boolean;
}

interface AIBuilderProps {
  onRequestLogin?: () => void;
}

const SUGGESTIONS = [
  "Create a crisp button click",
  "Design a success celebration",
  "Make an explosion effect",
  "Generate a heartbeat rhythm",
  "Build a notification alert",
  "Create a gentle wave pattern",
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

function extractPatterns(text: string): PatternResult[] {
  const patterns: PatternResult[] = [];
  const jsonBlockRegex = /```(?:json)?\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match;
  while ((match = jsonBlockRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.pattern && Array.isArray(parsed.pattern)) {
        patterns.push({
          name: parsed.name || "Custom Pattern",
          description: parsed.description || "AI-generated pattern",
          pattern: parsed.pattern.map((n: number) => Math.max(1, Math.min(10000, Math.round(n)))),
        });
      }
    } catch {}
  }
  return patterns;
}

function extractActions(text: string): ActionCommand[] {
  const actions: ActionCommand[] = [];
  const actionRegex = /```action\s*\n?\s*(\{[\s\S]*?\})\s*\n?\s*```/g;
  let match;
  while ((match = actionRegex.exec(text)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed.type) {
        actions.push({
          type: parsed.type,
          pattern: parsed.pattern?.map((n: number) => Math.max(1, Math.min(10000, Math.round(n)))),
          name: parsed.name,
          description: parsed.description,
        });
      }
    } catch {}
  }
  return actions;
}

function removeActionBlocks(text: string): string {
  return text.replace(/```action\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/g, "").trim();
}

function removeJsonBlocks(text: string): string {
  return removeActionBlocks(
    text.replace(/```(?:json)?\s*\n?\s*\{[\s\S]*?\}\s*\n?\s*```/g, "").trim()
  );
}

function getLoadingMessages(input: string): string[] {
  const lower = input.trim().toLowerCase();
  const isGreeting = /^(hi|hey|hello|sup|yo|what'?s up|howdy|hola)\b/.test(lower);
  if (isGreeting) return ["Typing..."];
  const isCode = /code|snippet|implement|javascript|typescript|navigator\.vibrate/.test(lower);
  if (isCode) return ["Writing code...", "Building snippet...", "Formatting output...", "Compiling logic..."];
  const isPlay = /play|start|run|execute|test|try/.test(lower);
  if (isPlay) return ["Preparing pattern...", "Setting up playback...", "Initializing vibration..."];
  const isStop = /stop|pause|end|halt/.test(lower);
  if (isStop) return ["Stopping..."];
  const isBuild = /create|make|build|generate|design|craft/.test(lower);
  if (isBuild) return ["Analyzing your idea...", "Designing waveform...", "Crafting vibration sequence...", "Fine-tuning intensity...", "Shaping the feel...", "Calibrating rhythm..."];
  const isModify = /change|modify|edit|adjust|longer|shorter|faster|slower|reverse|combine|mix|morph/.test(lower);
  if (isModify) return ["Adjusting pattern...", "Recalculating timing...", "Applying changes...", "Morphing waveform..."];
  const isEmotion = /emotion|feel|mood|happy|sad|angry|anxious|calm|excited|fear|love/.test(lower);
  if (isEmotion) return ["Mapping emotion to haptics...", "Calibrating intensity...", "Translating feeling..."];
  const isMusic = /music|bpm|beat|rhythm|tempo|song|sync/.test(lower);
  if (isMusic) return ["Analyzing rhythm...", "Syncing to beat...", "Building musical pattern...", "Matching tempo..."];
  const isGame = /game|damage|health|power-up|level|achievement|combo|fps|rpg/.test(lower);
  if (isGame) return ["Designing game haptic...", "Building interaction feedback...", "Crafting game feel..."];
  const isAccessibility = /accessibility|blind|deaf|hearing|impair|a11y/.test(lower);
  if (isAccessibility) return ["Designing accessible feedback...", "Optimizing for clarity...", "Building inclusive pattern..."];
  const isChain = /chain|sequence|combine|merge|mix|layer/.test(lower);
  if (isChain) return ["Chaining patterns...", "Building sequence...", "Layering feedback..."];
  const isExport = /export|download|save|file/.test(lower);
  if (isExport) return ["Preparing export...", "Packaging pattern..."];
  const isRepeat = /repeat|loop|continuous/.test(lower);
  if (isRepeat) return ["Setting up loop...", "Configuring repeat..."];
  const isTexture = /texture|rough|smooth|bumpy|silky|velvet/.test(lower);
  if (isTexture) return ["Simulating texture...", "Crafting tactile surface...", "Building touch feel..."];
  const isBreathing = /breath|meditat|relax|wellness|calm/.test(lower);
  if (isBreathing) return ["Designing breathing pattern...", "Calibrating rhythm...", "Creating calm flow..."];
  return ["Processing request...", "Working on it...", "Generating response..."];
}

// Track used loading messages to prevent repetition within a session
let lastUsedLoadingMsgs: string[] = [];
function getUniqueLoadingMessages(input: string): string[] {
  const msgs = getLoadingMessages(input);
  // Filter out recently used ones
  const fresh = msgs.filter(m => !lastUsedLoadingMsgs.includes(m));
  const result = fresh.length > 0 ? fresh : msgs;
  lastUsedLoadingMsgs = [...result];
  // Only keep last 6 used messages in memory
  if (lastUsedLoadingMsgs.length > 6) lastUsedLoadingMsgs = lastUsedLoadingMsgs.slice(-6);
  return result;
}

let msgId = 0;

export default function AIBuilder({ onRequestLogin }: AIBuilderProps) {
  const { trigger } = useHaptics();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [playingPattern, setPlayingPattern] = useState<string | null>(null);
  const [copiedPattern, setCopiedPattern] = useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [activeLoadingMsgs, setActiveLoadingMsgs] = useState<string[]>(["Typing..."]);
  const [repeatPattern, setRepeatPattern] = useState<number[] | null>(null);
  const [prevUser, setPrevUser] = useState(user);
  const [isListening, setIsListening] = useState(false);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);
  const loadingIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const repeatIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const pendingSendRef = useRef<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Detect login event — show welcome message
  useEffect(() => {
    if (!prevUser && user) {
      const welcomeMsg: Message = {
        id: `msg-${++msgId}`,
        role: "assistant",
        content: `Welcome back, **${user.email?.split("@")[0] || "friend"}**! 🎉 You're all set. Ask me to create any haptic pattern — I'll design, play, and export it for you.`,
        isStreaming: false,
      };
      setMessages(prev => [...prev, welcomeMsg]);
    }
    setPrevUser(user);
  }, [user]);

  // Handle pending send after suggestion click
  useEffect(() => {
    if (pendingSendRef.current && input === pendingSendRef.current && !isLoading) {
      pendingSendRef.current = null;
      const sendBtn = document.querySelector('[data-ai-send]') as HTMLButtonElement;
      if (sendBtn) sendBtn.click();
    }
  }, [input, isLoading]);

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
      if (recognitionRef.current) { try { recognitionRef.current.stop(); } catch {} }
    };
  }, []);

  // Rotate loading messages
  useEffect(() => {
    if (isLoading && messages[messages.length - 1]?.role === "user") {
      setLoadingMsgIndex(0);
      loadingIntervalRef.current = setInterval(() => {
        setLoadingMsgIndex(prev => (prev + 1) % activeLoadingMsgs.length);
      }, 1800);
    } else {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    }
    return () => { if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current); };
  }, [isLoading, messages, activeLoadingMsgs]);

  const executeAction = useCallback((action: ActionCommand) => {
    if (action.type === "play" && action.pattern) {
      stopVibration();
      if (repeatIntervalRef.current) { clearInterval(repeatIntervalRef.current); repeatIntervalRef.current = undefined; }
      setRepeatPattern(null);
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      triggerCustom(action.pattern);
      setPlayingPattern("ai-action");
      const dur = action.pattern.reduce((a, b) => a + b, 0);
      playTimeoutRef.current = setTimeout(() => setPlayingPattern(null), dur + 50);
    } else if (action.type === "stop") {
      stopVibration();
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      if (repeatIntervalRef.current) { clearInterval(repeatIntervalRef.current); repeatIntervalRef.current = undefined; }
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
      repeatIntervalRef.current = setInterval(() => { triggerCustom(pat); }, dur + 120);
    } else if (action.type === "editor" && action.pattern) {
      window.dispatchEvent(new CustomEvent("load-pattern-to-editor", { detail: { pattern: action.pattern } }));
      window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "builder" } }));
      trigger("success" as any);
    } else if (action.type === "export") {
      const data = JSON.stringify({ name: action.name || "Pattern", description: action.description || "", pattern: action.pattern }, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${(action.name || "pattern").replace(/\s+/g, "-").toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      trigger("success" as any);
    }
  }, [trigger]);

  const stopRepeat = useCallback(() => {
    stopVibration();
    if (repeatIntervalRef.current) { clearInterval(repeatIntervalRef.current); repeatIntervalRef.current = undefined; }
    if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
    setPlayingPattern(null);
    setRepeatPattern(null);
  }, []);

  // Voice input
  const toggleVoiceInput = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
      // Do NOT auto-send — just populate the input
      if (event.results[0]?.isFinal) {
        setIsListening(false);
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
    setIsListening(true);
    trigger("click" as any);
  }, [isListening, trigger]);

  // Music file upload
  const handleMusicUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setShowPlusMenu(false);
    
    // Create a message that describes the uploaded music
    const text = `I uploaded a music file: "${file.name}" (${(file.size / 1024).toFixed(0)}KB). Please create a haptic pattern that would sync with this type of audio.`;
    pendingSendRef.current = text;
    setInput(text);
    trigger("click" as any);
  }, [trigger]);

  const streamChat = useCallback(async (allMessages: { role: string; content: string }[]) => {
    const controller = new AbortController();
    abortRef.current = controller;

    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({ messages: allMessages }),
      signal: controller.signal,
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: "Network error" }));
      throw new Error(err.error || `Error ${resp.status}`);
    }

    if (!resp.body) throw new Error("No response body");

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let textBuffer = "";
    let fullContent = "";
    let streamDone = false;

    while (!streamDone) {
      const { done, value } = await reader.read();
      if (done) break;
      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "") continue;
        if (!line.startsWith("data: ")) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") { streamDone = true; break; }

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) {
            fullContent += content;
            setMessages(prev => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant") {
                return prev.map((m, i) =>
                  i === prev.length - 1 ? { ...m, content: fullContent, isStreaming: true } : m
                );
              }
              return [...prev, { id: `msg-${++msgId}`, role: "assistant", content: fullContent, isStreaming: true }];
            });
          }
        } catch {
          textBuffer = line + "\n" + textBuffer;
          break;
        }
      }
    }

    if (textBuffer.trim()) {
      for (let raw of textBuffer.split("\n")) {
        if (!raw) continue;
        if (raw.endsWith("\r")) raw = raw.slice(0, -1);
        if (raw.startsWith(":") || raw.trim() === "") continue;
        if (!raw.startsWith("data: ")) continue;
        const jsonStr = raw.slice(6).trim();
        if (jsonStr === "[DONE]") continue;
        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) fullContent += content;
        } catch {}
      }
    }

    return fullContent;
  }, []);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    trigger("click" as any);

    // If not logged in, show login prompt with typing delay
    if (!user) {
      const userMsg: Message = { id: `msg-${++msgId}`, role: "user", content: text };
      setMessages(prev => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);
      setActiveLoadingMsgs(["Typing..."]);
      await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
      const loginMsg: Message = {
        id: `msg-${++msgId}`,
        role: "assistant",
        content: "Hey! You need to **log in** to use the AI Builder. It's free and takes seconds. 👇",
        isStreaming: false,
      };
      setMessages(prev => [...prev, loginMsg]);
      setIsLoading(false);
      return;
    }

    setActiveLoadingMsgs(getLoadingMessages(text));

    const userMsg: Message = { id: `msg-${++msgId}`, role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const conversationHistory = [
      ...messages.filter(m => !m.isStreaming || m.content).map(m => ({ role: m.role, content: m.content })),
      { role: "user", content: text },
    ];

    try {
      const finalContent = await streamChat(conversationHistory);
      const patterns = extractPatterns(finalContent);
      const actions = extractActions(finalContent);
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) =>
            i === prev.length - 1 ? { ...m, content: finalContent, patterns, actions, isStreaming: false } : m
          );
        }
        return prev;
      });
      // Auto-execute actions
      for (const action of actions) {
        executeAction(action);
      }
      trigger("success" as any);
    } catch (e: any) {
      if (e.name === "AbortError") return;
      setMessages(prev => [
        ...prev,
        { id: `msg-${++msgId}`, role: "assistant", content: `⚠️ ${e.message || "Something went wrong."}`, isStreaming: false },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, trigger, messages, streamChat, user, onRequestLogin, executeAction]);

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

  const handleCopyCode = useCallback((codeKey: string, code: string) => {
    navigator.clipboard.writeText(code);
    trigger("success" as any);
    setCopiedCodeId(codeKey);
    setTimeout(() => setCopiedCodeId((current) => (current === codeKey ? null : current)), 2000);
  }, [trigger]);

  const handleSendToEditor = useCallback((pattern: number[]) => {
    window.dispatchEvent(new CustomEvent("load-pattern-to-editor", { detail: { pattern } }));
    window.dispatchEvent(new CustomEvent("switch-tab", { detail: { tab: "builder" } }));
    trigger("success" as any);
  }, [trigger]);

  const renderPatternCard = (p: PatternResult, msgId: string, pi: number) => {
    const patKey = `${msgId}-${pi}`;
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
          <svg width="100%" height={20} viewBox={`0 0 ${Math.max(duration, 1)} 20`} preserveAspectRatio="none" className="rounded overflow-hidden">
            <rect width={Math.max(duration, 1)} height={20} fill="hsl(var(--secondary))" opacity="0.3" rx="2" />
            {(() => {
              let x = 0;
              return p.pattern.map((val, i) => {
                const isVib = i % 2 === 0;
                const barH = isVib ? Math.max(2, (val / maxVal) * 16) : 0;
                const rect = isVib ? (
                  <rect key={i} x={x} y={20 - barH - 1} width={Math.max(val, 1)} height={barH} rx={1}
                    fill="hsl(var(--primary))" opacity={isPlaying ? 0.9 : 0.5} />
                ) : null;
                x += val;
                return rect;
              });
            })()}
          </svg>
        </div>
        <div className="flex border-t border-border/30">
          <button onClick={() => handlePlay(patKey, p.pattern)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors">
            {isPlaying ? <Square className="w-3 h-3 text-primary" /> : <Play className="w-3 h-3" />}
            {isPlaying ? "Stop" : "Play"}
          </button>
          <div className="w-px bg-border/30" />
          <button onClick={() => handleCopy(patKey, p.pattern)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors">
            {isCopied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
            {isCopied ? "Copied" : "Copy"}
          </button>
          <div className="w-px bg-border/30" />
          <button onClick={() => handleSendToEditor(p.pattern)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-[10px] font-heading font-semibold text-primary hover:text-primary/80 transition-colors">
            <ArrowRight className="w-3 h-3" />
            Edit
          </button>
        </div>
      </div>
    );
  };

  const renderMarkdownCode = useCallback((msgId: string) => {
    let blockIndex = 0;

    return {
      code: ({ inline, className, children, ...props }: ComponentPropsWithoutRef<"code"> & { inline?: boolean }) => {
        const rawCode = String(children).replace(/\n$/, "");

        if (inline) {
          return (
            <code
              className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] text-foreground"
              {...props}
            >
              {children}
            </code>
          );
        }

        const language = className?.replace("language-", "") || "code";
        const codeKey = `${msgId}-code-${blockIndex++}`;
        const isCopied = copiedCodeId === codeKey;

        return (
          <div className="group relative my-3 overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-3 py-2">
              <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {language}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(codeKey, rawCode)}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/80 px-2 py-1 text-[10px] font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                {isCopied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
                {isCopied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto p-3 text-xs leading-relaxed text-foreground">
              <code className={className} {...props}>
                {rawCode}
              </code>
            </pre>
          </div>
        );
      },
    };
  }, [copiedCodeId, handleCopyCode]);

  const hasSpeechRecognition = typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-14 h-14 rounded-[14px] gradient-primary flex items-center justify-center mb-3 shadow-lg shadow-primary/20">
              <Bot className="w-7 h-7 text-primary-foreground" />
            </div>

            <p className="text-xs text-muted-foreground mb-5 max-w-[260px]">
              Ask me to create any haptic pattern. I'll design it, explain it, and let you play it instantly.
            </p>
            <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { pendingSendRef.current = s; setInput(s); trigger("click" as any); }}
                  className="text-left p-2.5 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <span className="text-[11px] font-heading text-foreground leading-snug">{s}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const isLoginPrompt = !user && msg.role === "assistant" && msg.content.includes("log in");

          return (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[88%] ${msg.role === "user" ? "gradient-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2.5" : ""}`}>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-5 h-5 rounded-[6px] gradient-primary flex items-center justify-center">
                    <Bot className="w-3 h-3 text-primary-foreground" />
                  </div>
                  <span className="text-[10px] font-heading font-semibold text-muted-foreground uppercase tracking-wider">
                    AI Builder
                  </span>
                  {msg.isStreaming && (
                    <Loader2 className="w-3 h-3 text-primary animate-spin" />
                  )}
                </div>
              )}

              {msg.role === "assistant" ? (
                <div className="text-sm leading-relaxed text-foreground prose prose-sm prose-neutral dark:prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_li]:my-0.5 [&_pre]:my-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_code]:font-mono">
                  <ReactMarkdown components={renderMarkdownCode(msg.id)}>{removeJsonBlocks(msg.content)}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              )}

              {msg.patterns && msg.patterns.length > 0 && !msg.isStreaming && (
                <div className="mt-3 space-y-2">
                  {msg.patterns.map((p, pi) => renderPatternCard(p, msg.id, pi))}
                </div>
              )}

              {isLoginPrompt && (
                <div className="mt-3">
                  <Button onClick={onRequestLogin} size="sm" className="gradient-primary text-primary-foreground font-heading gap-2">
                    <LogIn className="w-3.5 h-3.5" />
                    Login
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
          );
        })}

        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-1">
            <div className="w-5 h-5 rounded-[6px] gradient-accent flex items-center justify-center">
              <Bot className="w-3 h-3 text-accent-foreground" />
            </div>
            <div className="flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={loadingMsgIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-xs text-muted-foreground font-heading"
                >
                  {activeLoadingMsgs[loadingMsgIndex % activeLoadingMsgs.length]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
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
          <motion.button whileTap={{ scale: 0.9 }} onClick={stopRepeat}
            className="text-[10px] font-heading font-semibold text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg border border-border">
            Stop
          </motion.button>
        </div>
      )}

      {/* Hidden file input for music */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={handleMusicUpload}
      />

      {/* Input */}
      <div className="border-t border-border/50 p-3 glass flex-shrink-0">
        <div className="flex gap-2 items-center">
          {/* Plus button */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowPlusMenu(!showPlusMenu)}
              className="h-10 w-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              {showPlusMenu ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </motion.button>
            <AnimatePresence>
              {showPlusMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute bottom-12 left-0 rounded-xl border border-border bg-card shadow-lg overflow-hidden min-w-[160px] z-50"
                >
                  <button
                    onClick={() => { fileInputRef.current?.click(); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-heading text-foreground hover:bg-secondary/50 transition-colors"
                  >
                    <Music className="w-3.5 h-3.5 text-primary" />
                    Upload Music
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Describe the haptic pattern you need..."
            className="flex-1 h-10 px-4 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body"
          />

          {/* Voice input */}
          {hasSpeechRecognition && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleVoiceInput}
              className={`h-10 w-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                isListening 
                  ? "border-destructive bg-destructive/10 text-destructive" 
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </motion.button>
          )}

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            data-ai-send
            className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center disabled:opacity-50 shadow-md shadow-primary/20 flex-shrink-0"
          >
            <Send className="w-4 h-4 text-primary-foreground" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
