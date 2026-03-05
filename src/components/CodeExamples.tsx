import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Terminal, Smartphone, Globe, Layers, Package, Code2, FileCode, Plug } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const codeExamples = [
  {
    title: "Vanilla JavaScript",
    icon: FileCode,
    language: "js",
    code: `// haptics.js — drop-in utility
const haptics = {
  trigger(type) {
    const patterns = {
      light: 10, medium: 25, heavy: 60,
      success: [20, 30, 20],
      error: [60, 40, 60],
      warning: [40, 20, 40],
    };
    if ("vibrate" in navigator) {
      navigator.vibrate(patterns[type] || 10);
    }
  }
};

// Usage
btn.addEventListener("click", () => haptics.trigger("light"));
form.addEventListener("submit", () => haptics.trigger("success"));`,
  },
  {
    title: "React Hook",
    icon: Code2,
    language: "tsx",
    code: `import { useCallback, useRef } from "react";

export function useHaptics() {
  const supported = useRef("vibrate" in navigator);

  const trigger = useCallback((type = "light") => {
    if (!supported.current) return false;
    const patterns = {
      light: 10, medium: 25, heavy: 60,
      success: [20, 30, 20],
      error: [60, 40, 60],
    };
    return navigator.vibrate(patterns[type] || 10);
  }, []);

  return { trigger, isSupported: supported.current };
}

// In your component:
function LikeButton() {
  const { trigger } = useHaptics();
  return (
    <button onClick={() => trigger("success")}>
      Like
    </button>
  );
}`,
  },
  {
    title: "Form Validation",
    icon: Layers,
    language: "tsx",
    code: `function ContactForm() {
  const { trigger } = useHaptics();

  const handleSubmit = async (data) => {
    const errors = validate(data);
    if (errors.length > 0) {
      trigger("error"); // Shake feedback on validation fail
      return showErrors(errors);
    }

    try {
      await submitForm(data);
      trigger("success"); // Confirmation pattern
      showToast("Message sent!");
    } catch (err) {
      trigger("warning"); // Caution signal on network error
      showToast("Failed to send");
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}`,
  },
  {
    title: "Custom Patterns",
    icon: Terminal,
    language: "ts",
    code: `// Custom vibration patterns
// Pattern: [vibrate, pause, vibrate, pause, ...]

// Heartbeat
navigator.vibrate([40, 100, 60, 300, 40, 100, 60]);

// Countdown: 3... 2... 1... GO!
navigator.vibrate([20, 200, 20, 200, 20, 200, 60]);

// Level up — rising intensity
navigator.vibrate([10, 30, 15, 30, 20, 30, 30, 100, 50]);

// SOS in Morse code
navigator.vibrate([
  20,60,20,60,20,140,  // ...
  50,60,50,60,50,140,  // ---
  20,60,20,60,20       // ...
]);`,
  },
  {
    title: "Game Integration",
    icon: Smartphone,
    language: "tsx",
    code: `function GameEngine() {
  const { trigger } = useHaptics();

  const onCoinCollect = () => {
    trigger("coin-collect");
    updateScore(+10);
  };

  const onPlayerHit = () => {
    trigger("hit");
    updateHealth(-1);
  };

  const onLevelUp = () => {
    trigger("level-up");
    showCelebration();
  };

  const onCombo = (count) => {
    if (count >= 5) trigger("combo-5");
    else if (count >= 3) trigger("combo-3");
    else trigger("combo-2");
  };

  return <Canvas onCollect={onCoinCollect} />;
}`,
  },
  {
    title: "Navigation & Gestures",
    icon: Globe,
    language: "tsx",
    code: `function SwipeableCard({ onDismiss }) {
  const { trigger } = useHaptics();
  const x = useMotionValue(0);

  return (
    <motion.div
      drag="x"
      style={{ x }}
      onDragStart={() => trigger("drag-start")}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 100) {
          trigger("swipe");
          onDismiss();
        } else {
          trigger("scroll-end");
        }
      }}
    >
      <CardContent />
    </motion.div>
  );
}

// Tab navigation
function TabBar({ tabs, active, onChange }) {
  const { trigger } = useHaptics();
  return tabs.map(tab => (
    <button
      key={tab.id}
      onClick={() => { trigger("tab-switch"); onChange(tab.id); }}
    >
      {tab.label}
    </button>
  ));
}`,
  },
  {
    title: "NPM Package Setup",
    icon: Package,
    language: "bash",
    code: `# Install (coming soon)
npm install web-haptics

# Import in your project
import webHaptics from "web-haptics";
import { useWebHaptics } from "web-haptics/react";

# Trigger haptics
webHaptics.trigger("success");

# React usage
const { trigger, isSupported } = useWebHaptics();

<button onClick={() => trigger("light")}>
  Tap me
</button>`,
  },
  {
    title: "Full Integration Guide",
    icon: Plug,
    language: "ts",
    code: `// Step 1: Copy haptics.ts into your project
// Step 2: Import the functions you need

import {
  trigger,        // Fire a preset pattern
  triggerCustom,   // Fire a custom pattern
  stopVibration,   // Cancel active vibration
  isHapticsSupported,
  isMobileDevice,
  getAllPresets,    // Get all 100+ presets
  getPresetsByCategory, // Filter by category
  getPatternCode,  // Get code string for any preset
} from "./haptics";

// Step 3: Wire up to user interactions
document.querySelectorAll("[data-haptic]").forEach(el => {
  el.addEventListener("click", () => {
    trigger(el.dataset.haptic || "light");
  });
});

// Step 4: Use in HTML
// <button data-haptic="success">Save</button>
// <button data-haptic="error">Delete</button>
// <input data-haptic="selection" type="checkbox" />`,
  },
];

export default function CodeExamples() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { trigger } = useHaptics();

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    trigger("success" as any);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {codeExamples.map((example, i) => {
        const Icon = example.icon;
        return (
          <motion.div
            key={i}
            whileHover={{ y: -2 }}
            className="rounded-xl border border-border overflow-hidden bg-card"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-primary" />
                <span className="font-heading font-semibold text-sm text-foreground">{example.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-heading bg-secondary px-2 py-0.5 rounded-md">{example.language}</span>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => copyCode(example.code, i)}
                  className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                >
                  {copiedIndex === i ? (
                    <Check className="w-3.5 h-3.5 text-success" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </motion.button>
              </div>
            </div>
            <pre className="p-4 overflow-x-auto text-xs leading-relaxed max-h-80">
              <code className="font-mono text-foreground/80">{example.code}</code>
            </pre>
          </motion.div>
        );
      })}
    </div>
  );
}
