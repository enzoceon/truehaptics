import { useState, useEffect, useRef, useCallback } from "react";
import { Copy, Check, Zap, Terminal, Layers, Globe, Smartphone, Code2, Gauge, Palette, Activity, Vibrate } from "lucide-react";
import HapticPlayground from "@/components/HapticPlayground";
import PatternBuilder from "@/components/PatternBuilder";
import CodeExamples from "@/components/CodeExamples";
import FAQSection from "@/components/FAQSection";
import AIPromptSection from "@/components/AIPromptSection";
import AIBuilder from "@/components/AIBuilder";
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
  const playgroundScrollRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  const completeOnboarding = () => {
    localStorage.setItem(ONBOARDING_KEY, "1");
    setShowOnboarding(false);
    trigger("success" as any);
  };

  // Listen for tab switch events from AI Builder
  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent).detail?.tab as TabId;
      if (tab) setActiveTab(tab);
    };
    window.addEventListener("switch-tab", handler);
    return () => window.removeEventListener("switch-tab", handler);
  }, []);

  const handleScroll = useCallback(() => {
    const el = playgroundScrollRef.current;
    if (!el) return;
    const st = el.scrollTop;
    const delta = st - lastScrollTop.current;
    const atBottom = st + el.clientHeight >= el.scrollHeight - 10;
    if (atBottom) {
      setTabsVisible(true);
    } else if (delta > 8 && st > 40) {
      setTabsVisible(false);
    } else if (delta < -8) {
      setTabsVisible(true);
    }
    lastScrollTop.current = st;
  }, []);

  const handleDoubleTap = useCallback((tab: TabId) => {
    trigger("click" as any);
    if (tab === "playground") {
      playgroundScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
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
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 h-12 border-b border-border/50 glass flex-shrink-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[8px] gradient-primary flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground text-sm">TrueHaptics</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${isSupported ? "bg-success" : "bg-warning"}`} />
          <span className="text-[10px] text-muted-foreground font-heading">
            {isSupported ? isMobile ? "Haptics Active" : "Visual Mode" : "Unsupported"}
          </span>
        </div>
      </header>

      {/* All tabs mounted — state preserved across switches */}
      <div className="flex-1 overflow-hidden relative">
        {/* Playground */}
        <div
          ref={playgroundScrollRef}
          onScroll={handleScroll}
          style={{ display: activeTab === "playground" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          <PlaygroundTab />
        </div>

        {/* Editor */}
        <div
          style={{ display: activeTab === "builder" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          <EditorTab />
        </div>

        {/* AI Builder */}
        <div
          style={{ display: activeTab === "ai" ? "flex" : "none" }}
          className="h-full flex-col pb-16"
        >
          <div className="px-4 pt-4 pb-1 flex-shrink-0">
            <h1 className="font-heading text-lg font-bold text-foreground inline">AI Builder</h1>
            <span className="text-sm text-muted-foreground ml-1.5">— describe what you need</span>
          </div>
          <div className="flex-1 min-h-0">
            <AIBuilder />
          </div>
        </div>

        {/* Docs */}
        <div
          style={{ display: activeTab === "docs" ? "block" : "none" }}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y scrollbar-hide pb-16"
        >
          <DocsTab />
        </div>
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
        <p className="mt-1 text-xs text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis">{totalPresets.toLocaleString()} patterns across {totalCategories} categories. Tap to feel.</p>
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

/* ─── Docs Tab (now includes FAQ at bottom) ─── */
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
    { icon: Vibrate, title: `${totalPresets}+ Patterns`, desc: "Pre-built haptic patterns across many categories", gradient: "gradient-primary" },
    { icon: Smartphone, title: "Mobile-First", desc: "Optimized for touch with safe-area support", gradient: "gradient-accent" },
    { icon: Code2, title: "Copy & Use", desc: "One tap to copy, ready for production", gradient: "gradient-success" },
    { icon: Gauge, title: "Zero Dependencies", desc: "Native Vibration API. No bloat", gradient: "gradient-warning" },
    { icon: Palette, title: "Visual Preview", desc: "Waveforms on unsupported devices", gradient: "gradient-info" },
    { icon: Layers, title: "Pattern Editor", desc: "Design sequences with waveform preview", gradient: "gradient-primary" },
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
          <div key={i} onClick={() => trigger("light" as any)} className="rounded-xl border border-border p-4 bg-card active:scale-[0.97] transition-transform">
            <div className={`w-9 h-9 rounded-lg ${f.gradient} flex items-center justify-center mb-2.5`}>
              <f.icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-foreground text-xs">{f.title}</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{f.desc}</p>
          </div>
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
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 h-6 px-2.5 rounded-md bg-secondary text-[10px] font-heading text-muted-foreground active:scale-[0.85] transition-transform"
          >
            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed">
          <code className="font-mono text-foreground/80">{quickCode}</code>
        </pre>
      </div>

      {/* Code Examples */}
      <h2 className="font-heading text-lg font-bold text-foreground mb-3">Code Examples</h2>
      <CodeExamples />

      {/* AI-Ready Prompt */}
      <AIPromptSection />

      {/* FAQ Section */}
      <div className="mt-8">
        <h2 className="font-heading text-lg font-bold text-foreground mb-3">Frequently Asked Questions</h2>
        <FAQSection />
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-border text-center">
        <p className="text-[10px] text-muted-foreground/70 font-heading">&copy; 2026 TrueHaptics. All rights reserved.</p>
      </div>
    </div>
  );
}
