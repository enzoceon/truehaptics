import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { getAllPresets, getAllCategories } from "@/lib/haptics";

const aiPrompt = `Add haptic feedback (vibration) to my web app using the Web Vibration API (navigator.vibrate). Here's exactly what I need:

## 1. Create a haptics utility file (haptics.ts or haptics.js)

It should include:
- A "trigger" function that accepts a preset name and calls navigator.vibrate() with the matching pattern
- A "triggerCustom" function that accepts a raw number[] pattern
- A "stopVibration" function that calls navigator.vibrate(0)
- An "isHapticsSupported" check: "vibrate" in navigator
- An "isMobileDevice" check using userAgent

## 2. Include these preset patterns (vibrate/pause in ms):

**Basic feedback:**
- light: [10] — subtle tap
- medium: [25] — standard tap
- heavy: [50] — strong tap
- success: [20, 30, 20] — confirmation
- error: [60, 40, 60] — failure alert
- warning: [40, 20, 40] — caution signal

**UI interactions:**
- click: [8] — button press
- toggle: [12, 20, 12] — switch flip
- selection: [15] — item selected
- tab-switch: [10, 15, 10] — navigation tab change
- swipe: [15, 10, 25] — swipe gesture
- drag-start: [20] — drag initiated
- scroll-end: [8] — scroll snap

**Notifications:**
- notification: [30, 50, 30, 50, 30] — alert
- message-received: [20, 40, 15] — incoming message
- alarm: [60, 30, 60, 30, 60, 30, 60] — urgent alarm

**Gaming:**
- coin-collect: [10, 15, 8] — pickup
- hit: [40, 20, 60] — damage taken
- level-up: [15, 20, 15, 20, 30, 40, 50] — celebration
- combo-3: [15, 10, 15, 10, 25] — 3x combo

## 3. Create a React hook (useHaptics)

\`\`\`ts
function useHaptics() {
  const trigger = (type: string) => { /* vibrate with preset */ };
  const triggerCustom = (pattern: number[]) => { /* vibrate with custom */ };
  const stop = () => navigator.vibrate(0);
  const isSupported = "vibrate" in navigator;
  return { trigger, triggerCustom, stop, isSupported };
}
\`\`\`

## 4. Wire up to UI events

- Button clicks → trigger("light") or trigger("click")
- Form submit success → trigger("success")
- Form validation error → trigger("error")
- Toggle switches → trigger("toggle")
- Tab navigation → trigger("tab-switch")
- Swipe gestures → trigger("swipe")
- Pull-to-refresh → trigger("medium")
- Notifications → trigger("notification")

## 5. Important requirements

- Graceful fallback: if vibration isn't supported, do nothing (no errors)
- Mobile-first: only vibrate on mobile devices, skip on desktop
- Keep patterns short (under 500ms total) for UI feedback
- No external dependencies — use native navigator.vibrate() only
- TypeScript types for all functions and presets
- Export everything for easy imports

Generate the complete implementation with all files ready to drop into my project.`;

export default function AIPromptSection() {
  const [copied, setCopied] = useState(false);
  const { trigger } = useHaptics();

  const handleCopy = () => {
    navigator.clipboard.writeText(aiPrompt);
    trigger("success" as any);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mt-8">
      <h2 className="font-heading text-lg font-bold text-foreground mb-1.5">AI-Ready Prompt</h2>
      <p className="text-xs text-muted-foreground mb-3">
        Copy this prompt into ChatGPT, Claude, Lovable, or any AI tool to instantly add haptics to your project.
      </p>

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-heading font-semibold text-xs text-foreground">Full Implementation Prompt</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleCopy}
            className="flex items-center gap-1.5 h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-heading font-semibold"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Copy Prompt"}
          </motion.button>
        </div>
        <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed max-h-72 scrollbar-hide">
          <code className="font-mono text-foreground/80 whitespace-pre-wrap">{aiPrompt}</code>
        </pre>
      </div>
    </div>
  );
}
