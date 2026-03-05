import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const faqs = [
  {
    q: "Which browsers support the Vibration API?",
    a: "Chrome and Firefox on Android support the Vibration API. Safari on iOS does not currently support navigator.vibrate. Desktop browsers silently ignore vibration calls.",
  },
  {
    q: "Will haptics work on desktop?",
    a: "No physical vibration will occur on desktop, but TrueHaptics provides visual feedback for all patterns so you can still design and preview haptic interactions.",
  },
  {
    q: "Do haptics drain battery?",
    a: "Haptic feedback uses the vibration motor for very short durations (5-60ms typically) and has negligible impact on battery life.",
  },
  {
    q: "Can I create custom vibration patterns?",
    a: "Yes. Use the Pattern Builder to create custom patterns, or call triggerCustom() with any array of millisecond values representing alternating vibrate/pause durations.",
  },
  {
    q: "Is a user gesture required?",
    a: "Yes. Browsers require a user interaction (click, tap, etc.) before allowing vibration. This prevents abuse and ensures haptics are intentional.",
  },
  {
    q: "How do I integrate this into my project?",
    a: "Copy the haptics utility module into your project, import the trigger function, and call it on user interactions like button clicks, form submissions, or swipe gestures.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { trigger } = useHaptics();

  const toggle = (i: number) => {
    trigger("click");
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
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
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
