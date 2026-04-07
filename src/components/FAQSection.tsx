import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { LIBRARY_PRESET_COUNT } from "@/lib/haptics";

const faqs = [
  {
    q: "Which browsers support vibration today?",
    a: "Chrome and Firefox on Android support navigator.vibrate(). Desktop browsers usually ignore vibration calls, and iOS Safari still has no native Vibration API support.",
  },
  {
    q: "How does TrueHaptics behave on unsupported devices?",
    a: "It safely falls back to visual waveform feedback and returns false from trigger calls, so your app does not crash or block user flows.",
  },
  {
    q: "Can I ship this in production apps?",
    a: "Yes. The core utilities are lightweight, dependency-free, and designed for production usage with graceful fallback behavior.",
  },
  {
    q: "How many presets are available now?",
    a: `The library now ships with ${LIBRARY_PRESET_COUNT.toLocaleString()} presets across built-in and custom-editable categories, covering short UI taps through long cinematic patterns.`,
  },
  {
    q: "What is the best way to trigger haptics in React?",
    a: "Use the useHaptics() hook, then call trigger() inside user-initiated events such as clicks, taps, toggles, form submissions, and drag handles.",
  },
  {
    q: "Can I create and edit custom patterns visually?",
    a: "Yes. The Editor lets you tune segment durations, switch vibrate/pause segments, preview the waveform live, and copy code instantly.",
  },
  {
    q: "What pattern format does the app use?",
    a: "Patterns are arrays of milliseconds: [vibrate, pause, vibrate, pause...]. Example: [20, 30, 20] means vibrate 20ms, pause 30ms, vibrate 20ms.",
  },
  {
    q: "Is there a max segment duration in the Editor?",
    a: "Yes. Each segment is clamped to 10,000ms to prevent extreme values from creating unstable behavior on different devices.",
  },
  {
    q: "Can I import existing vibration code?",
    a: "Yes. Upload .js, .ts, .json, or .txt files containing navigator.vibrate([...]) or JSON with a pattern array and it will parse into the editor.",
  },
  {
    q: "Does Repeat mode loop continuously?",
    a: "Yes. Repeat mode loops until stopped. You can stop via the Stop control or by tapping the active preset again.",
  },
  {
    q: "Why do user gestures matter for haptics?",
    a: "Browsers require a user interaction before vibration is allowed. This protects users from abusive or unexpected background vibration.",
  },
  {
    q: "Will heavy haptics drain battery?",
    a: "Short UI patterns have minimal battery impact. Long looping patterns naturally consume more power, so reserve them for intentional experiences.",
  },
  {
    q: "What categories work best for onboarding flows?",
    a: "Use subtle Basic/UI presets for confirmations and progression. Reserve Alerts or intense categories for warnings and critical states.",
  },
  {
    q: "How should I design accessible haptic feedback?",
    a: "Pair haptics with visual state changes and clear text labels. Never use haptics as the only feedback channel for critical information.",
  },
  {
    q: "Can haptics be synced with animations?",
    a: "Yes. Trigger haptics at key animation points (entry, settle, success, error) to create tighter motion-feedback coupling.",
  },
  {
    q: "How do I test haptics quickly while building?",
    a: "Use the Playground for preset exploration, then jump to the Editor for live tuning and immediate code output.",
  },
  {
    q: "Can I stop any running vibration immediately?",
    a: "Yes. The app calls stopVibration() (navigator.vibrate(0)) to force stop active patterns and loops.",
  },
  {
    q: "Should I use very long cinematic presets in everyday UI?",
    a: "Usually no. Keep everyday interactions short and crisp; use cinematic/epic patterns for moments where users expect immersive feedback.",
  },
  {
    q: "Can this work offline in a PWA?",
    a: "Yes. Haptic triggering is local to the device browser and works offline as long as the app and scripts are available.",
  },
  {
    q: "What is the fastest integration path for new projects?",
    a: "Copy the utility, call trigger() on key interactions, map a small set of patterns by context, then validate on real Android hardware.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { trigger } = useHaptics();

  const toggle = (i: number) => {
    trigger("click" as any);
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="space-y-2 max-w-3xl mx-auto">
      {faqs.map((faq, i) => (
        <motion.div
          key={i}
          initial={false}
          className="rounded-xl border border-border overflow-hidden bg-card"
        >
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between p-4 text-left gap-3"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-7 h-7 rounded-md bg-info/15 text-info flex items-center justify-center shrink-0">
                <span className="text-[10px] font-heading font-bold">{i + 1}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <HelpCircle className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-[10px] uppercase tracking-wider font-heading font-semibold text-muted-foreground">Question</span>
                </div>
                <span className="font-heading font-semibold text-sm text-foreground leading-snug">{faq.q}</span>
              </div>
            </div>
            <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
            </motion.div>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="px-14 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
