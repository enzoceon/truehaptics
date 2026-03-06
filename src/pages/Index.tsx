import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Vibrate, Copy, Check, Zap, Terminal, Layers, Globe, Smartphone, Code2, Gauge, Palette } from "lucide-react";
import HapticPlayground from "@/components/HapticPlayground";
import PatternBuilder from "@/components/PatternBuilder";
import CodeExamples from "@/components/CodeExamples";
import FAQSection from "@/components/FAQSection";
import Onboarding from "@/components/Onboarding";
import BottomTabs, { type TabId } from "@/components/BottomTabs";
import { useHaptics } from "@/hooks/useHaptics";
import { getAllPresets, getAllCategories } from "@/lib/haptics";

const ONBOARDING_KEY = "truehaptics_onboarded";

export default function Index() {
  const { trigger, isSupported, isMobile } = useHaptics();
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem(ONBOARDING_KEY);
  });
  const [activeTab, setActiveTab] = useState<TabId>("playground");
  const [tabsVisible, setTabsVisible] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  const completeOnboarding = () => {
    localStorage.setItem(ONBOARDING_KEY, "1");
    setShowOnboarding(false);
    trigger("success" as any);
  };

  const handleScroll = useCallback(() => {
    if (activeTab !== "playground") {
      setTabsVisible(true);
      return;
    }

    const el = scrollRef.current;
    if (!el) return;
    const st = el.scrollTop;
    const delta = st - lastScrollTop.current;
    if (delta > 8 && st > 40) {
      setTabsVisible(false);
    } else if (delta < -8) {
      setTabsVisible(true);
    }
    lastScrollTop.current = st;
  }, [activeTab]);

  const handleDoubleTap = useCallback((tab: TabId) => {
    trigger("click" as any);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [trigger]);

  useEffect(() => {
    if (activeTab !== "playground") {
      setTabsVisible(true);
    }
  }, [activeTab]);

  if (showOnboarding) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  return (
    <div className="bg-background" style={{ height: "100dvh", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <header className="sticky top-0 flex items-center justify-between px-4 h-12 border-b border-border/50 glass flex-shrink-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <Vibrate className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground text-sm">TrueHaptics</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${isSupported ? "bg-success" : "bg-warning"}`} />
          <span className="text-[10px] text-muted-foreground font-heading">
            {isSupported ? (isMobile ? "Haptics Active" : "Visual Mode") : "Unsupported"}
          </span>
        </div>
      </header>

      {/* Tab content */}
      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === "playground" && <PlaygroundTab />}
            {activeTab === "builder" && <EditorTab />}
            {activeTab === "docs" && <DocsTab />}
            {activeTab === "faq" && <FaqTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom tabs */}
      <BottomTabs active={activeTab} onChange={setActiveTab} visible={tabsVisible} onDoubleTap={handleDoubleTap} />
    </div>
  );
}

/* ─── Playground Tab ─── */
function PlaygroundTab() {
  const totalPresets = getAllPresets().length;
  const totalCategories = getAllCategories().length;

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Haptic Playground</h1>
        <p className="mt-1 text-sm text-muted-foreground">{totalPresets} patterns across {totalCategories} categories. Tap to feel.</p>
      </div>
      <HapticPlayground />
    </div>
  );
}

/* ─── Editor Tab ─── */
function EditorTab() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Pattern Editor</h1>
        <p className="mt-1 text-sm text-muted-foreground">Edit custom vibration sequences in real time.</p>
      </div>
      <PatternBuilder />
    </div>
  );
}

/* ─── Docs Tab ─── */
function DocsTab() {
  const { trigger } = useHaptics();
  const [copied, setCopied] = useState(false);
  const totalPresets = getAllPresets().length;

  const quickCode = `import { trigger } from "./haptics";

// Button click
button.onclick = () => trigger("light");

// Form success
trigger("success");

// Custom pattern
navigator.vibrate([20, 30, 20, 30, 40]);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(quickCode);
    trigger("success" as any);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const integrationSteps = [
    { step: "1", title: "Copy the utility", desc: "Drop haptics.ts into your project. Zero dependencies.", icon: Copy },
    { step: "2", title: "Import & trigger", desc: "Call trigger() on user interactions.", icon: Terminal },
    { step: "3", title: "Choose patterns", desc: `Pick from ${totalPresets}+ presets or build custom.`, icon: Layers },
    { step: "4", title: "Ship it", desc: "Works on Android. Graceful fallback elsewhere.", icon: Globe },
  ];

  const features = [
    { icon: Vibrate, title: `${totalPresets}+ Patterns`, desc: "Pre-built haptic patterns across 22 categories", gradient: "gradient-primary" },
    { icon: Smartphone, title: "Mobile-First", desc: "Optimized for touch with safe-area support", gradient: "gradient-accent" },
    { icon: Code2, title: "Copy & Use", desc: "One tap to copy, ready for production", gradient: "gradient-success" },
    { icon: Gauge, title: "Zero Dependencies", desc: "Native Vibration API. No bloat", gradient: "gradient-warning" },
    { icon: Palette, title: "Visual Preview", desc: "Waveforms on unsupported devices", gradient: "gradient-info" },
    { icon: Layers, title: "Pattern Builder", desc: "Design sequences with waveform preview", gradient: "gradient-primary" },
  ];

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">Documentation</h1>
        <p className="mt-1 text-sm text-muted-foreground">Integration guide, features, and code examples.</p>
      </div>

      {/* Features */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">Features</h2>
      <div className="grid grid-cols-2 gap-3 mb-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.97 }}
            onClick={() => trigger("light" as any)}
            className="rounded-xl border border-border p-4 bg-card"
          >
            <div className={`w-9 h-9 rounded-lg ${f.gradient} flex items-center justify-center mb-2.5`}>
              <f.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-foreground text-xs">{f.title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Integration */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">How to Integrate</h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {integrationSteps.map((step, i) => (
          <div key={i} className="rounded-xl border border-border p-4 bg-card relative">
            <div className="absolute top-3 right-3 w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
              <span className="font-heading font-bold text-primary text-[10px]">{step.step}</span>
            </div>
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center mb-2">
              <step.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-foreground text-xs">{step.title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick Start */}
      <div className="rounded-xl border border-border overflow-hidden bg-card mb-6">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="font-heading font-semibold text-xs text-foreground">Quick Start</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleCopy}
            className="flex items-center gap-1 h-6 px-2.5 rounded-md bg-secondary text-[10px] font-heading text-muted-foreground"
          >
            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </motion.button>
        </div>
        <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed">
          <code className="font-mono text-foreground/80">{quickCode}</code>
        </pre>
      </div>

      {/* Code Examples */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">Code Examples</h2>
      <CodeExamples />

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-border text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center">
            <Vibrate className="w-3 h-3 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground text-sm">TrueHaptics</span>
        </div>
        <p className="text-[10px] text-muted-foreground/60 font-heading">&copy; 2026 TrueHaptics</p>
      </div>
    </div>
  );
}

/* ─── FAQ Tab ─── */
function FaqTab() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-foreground">FAQ</h1>
        <p className="mt-1 text-sm text-muted-foreground">Common questions about web haptics.</p>
      </div>
      <FAQSection />

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-border text-center">
        <p className="text-[10px] text-muted-foreground/60 font-heading">&copy; 2026 TrueHaptics</p>
      </div>
    </div>
  );
}
