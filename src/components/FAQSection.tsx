import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const faqs = [
  { q: "Which browsers support the Vibration API?", a: "Chrome and Firefox on Android fully support navigator.vibrate(). Safari on iOS does not currently support it. Desktop browsers silently ignore vibration calls, which is why TrueHaptics provides visual feedback as a fallback." },
  { q: "Will haptics work on desktop?", a: "No physical vibration occurs on desktop. TrueHaptics shows animated visual feedback for all patterns so you can design and preview haptic interactions on any device." },
  { q: "Do haptics drain battery?", a: "Haptic feedback uses the vibration motor for very short durations (typically 2-100ms per pulse) and has negligible impact on battery life." },
  { q: "Can I create custom vibration patterns?", a: "Yes. Use the Pattern Builder to create custom patterns visually, or call navigator.vibrate() with an array of millisecond values: [vibrate, pause, vibrate, pause, ...]." },
  { q: "Is a user gesture required?", a: "Yes. Browsers require a user interaction (click, tap, etc.) before allowing vibration. This prevents abuse and ensures haptics are intentional and user-initiated." },
  { q: "How do I integrate this into my project?", a: "Copy the haptics utility file into your project, import the trigger function, and call it on user interactions. Or use the React hook useHaptics() for React projects. See the Integration section for code examples." },
  { q: "How many patterns are included?", a: "TrueHaptics includes 100+ pre-built patterns organized into 12 categories: Basic, UI, Alerts, Gestures, Rhythms, Effects, Music, Games, Communication, Nature, Mechanical, and Navigation." },
  { q: "Can I use this in production?", a: "Absolutely. The haptics utility is zero-dependency, lightweight, and designed for production use. It gracefully falls back on unsupported devices by simply returning false." },
  { q: "What about iOS support?", a: "iOS Safari does not support the Vibration API. However, newer iOS versions support the Web Audio API and WebKit haptic engine for certain haptic feedback through UIFeedbackGenerator. TrueHaptics focuses on the cross-platform Vibration API." },
  { q: "Is there an npm package?", a: "An npm package (web-haptics) is coming soon. For now, copy the haptics.ts utility directly into your project — it's a single file with zero dependencies." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { trigger } = useHaptics();

  const toggle = (i: number) => {
    trigger("click" as any);
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="space-y-2 max-w-2xl mx-auto">
      {faqs.map((faq, i) => (
        <motion.div
          key={i}
          initial={false}
          className="rounded-xl border border-border overflow-hidden bg-card"
        >
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <span className="font-heading font-semibold text-sm text-foreground pr-4">{faq.q}</span>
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
                <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
