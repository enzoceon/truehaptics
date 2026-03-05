import { motion } from "framer-motion";
import { Fingerprint, Smartphone, Code2, Layers, Gauge, Palette, Package, Zap, BookOpen, Terminal, Copy, Check, Globe, Plug } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import HapticPlayground from "@/components/HapticPlayground";
import PatternBuilder from "@/components/PatternBuilder";
import CodeExamples from "@/components/CodeExamples";
import FAQSection from "@/components/FAQSection";
import { useHaptics } from "@/hooks/useHaptics";
import { getAllPresets, getAllCategories } from "@/lib/haptics";
import { useState } from "react";

const features = [
  { icon: Fingerprint, title: "100+ Patterns", desc: "Pre-built haptic patterns across 12 categories — from UI taps to game combos", gradient: "gradient-primary" },
  { icon: Smartphone, title: "Mobile-First", desc: "Optimized for touch devices with full safe-area and viewport support", gradient: "gradient-accent" },
  { icon: Code2, title: "Copy & Use", desc: "See the code for every preset. One tap to copy, ready for production", gradient: "gradient-success" },
  { icon: Layers, title: "Pattern Builder", desc: "Design custom vibration sequences with visual waveform preview", gradient: "gradient-warning" },
  { icon: Gauge, title: "Zero Dependencies", desc: "Lightweight utility built on the native Vibration API. No bloat", gradient: "gradient-info" },
  { icon: Palette, title: "Visual Preview", desc: "Animated waveforms show patterns even on unsupported devices", gradient: "gradient-primary" },
];

const integrationSteps = [
  { step: "1", title: "Copy the utility", desc: "Drop haptics.ts into your project. Zero dependencies, single file.", icon: Copy },
  { step: "2", title: "Import & trigger", desc: "Import trigger() and call it on any user interaction — clicks, swipes, forms.", icon: Terminal },
  { step: "3", title: "Choose patterns", desc: "Pick from 100+ presets or build custom patterns with the Pattern Builder.", icon: Layers },
  { step: "4", title: "Ship it", desc: "Works on all Android browsers. Graceful fallback on unsupported devices.", icon: Globe },
];

export default function Index() {
  const { trigger, isSupported, isMobile } = useHaptics();
  const totalPresets = getAllPresets().length;
  const totalCategories = getAllCategories().length;

  return (
    <div className="full-screen bg-background overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-5 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }} />
        <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-accent/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto mb-8 w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20"
          >
            <Fingerprint className="w-10 h-10 text-primary-foreground" />
          </motion.div>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            <span className="gradient-text">TrueHaptics</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed"
          >
            {totalPresets}+ haptic patterns across {totalCategories} categories. Feel, build, and ship vibration feedback for the mobile web.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                trigger("medium" as any);
                document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 px-8 rounded-xl gradient-primary text-primary-foreground font-heading font-semibold text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow w-full sm:w-auto"
            >
              Try {totalPresets}+ Patterns
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                trigger("light" as any);
                document.getElementById("integration")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 px-8 rounded-xl border border-border bg-card text-foreground font-heading font-semibold text-sm hover:bg-secondary transition-colors w-full sm:w-auto"
            >
              Integration Guide
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex items-center justify-center gap-2"
          >
            <div className={`w-2 h-2 rounded-full ${isSupported ? "bg-success" : "bg-warning"}`} />
            <span className="text-xs text-muted-foreground font-heading">
              {isSupported
                ? isMobile
                  ? "Haptics active on this device"
                  : "Haptics supported (visual mode on desktop)"
                : "Haptics not supported — visual preview mode"}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-5 py-16 md:py-24">
        <SectionReveal className="text-center mb-12" hapticType="light">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Built for Real Haptic Experiences</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Everything you need to add professional haptic feedback to your web applications.</p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <SectionReveal key={i} delay={i * 0.08} hapticType="click">
              <motion.div
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => trigger("light" as any)}
                className="rounded-xl border border-border p-5 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer h-full"
              >
                <div className={`w-11 h-11 rounded-xl ${f.gradient} flex items-center justify-center mb-4`}>
                  <f.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Playground */}
      <section id="playground" className="px-5 py-16 md:py-24 bg-secondary/30">
        <SectionReveal className="text-center mb-8" hapticType="medium">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Haptic Playground</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Tap any pattern to feel it. See the code, waveform, and copy it instantly.</p>
        </SectionReveal>

        <SectionReveal className="max-w-5xl mx-auto" delay={0.1}>
          <HapticPlayground />
        </SectionReveal>
      </section>

      {/* Pattern Builder */}
      <section className="px-5 py-16 md:py-24">
        <SectionReveal className="text-center mb-8" hapticType="selection">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Pattern Builder</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Design your own vibration sequences. Adjust timing, preview the waveform, and export.</p>
        </SectionReveal>

        <SectionReveal className="max-w-2xl mx-auto" delay={0.1}>
          <PatternBuilder />
        </SectionReveal>
      </section>

      {/* Integration */}
      <section id="integration" className="px-5 py-16 md:py-24 bg-secondary/30">
        <SectionReveal className="text-center mb-12" hapticType="light">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">How to Integrate</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Add haptic feedback to your project in under 5 minutes.</p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
          {integrationSteps.map((step, i) => (
            <SectionReveal key={i} delay={i * 0.1} hapticType="click">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-xl border border-border p-5 bg-card h-full relative"
              >
                <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="font-heading font-bold text-primary text-sm">{step.step}</span>
                </div>
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <step.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-sm">{step.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Quick start code */}
        <SectionReveal className="max-w-2xl mx-auto" delay={0.2}>
          <QuickStartBlock />
        </SectionReveal>
      </section>

      {/* Code Examples */}
      <section id="code" className="px-5 py-16 md:py-24">
        <SectionReveal className="text-center mb-8" hapticType="light">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Code Examples</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Production-ready snippets for every use case. Copy and integrate in minutes.</p>
        </SectionReveal>

        <SectionReveal className="max-w-5xl mx-auto" delay={0.1}>
          <CodeExamples />
        </SectionReveal>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 md:py-24 bg-secondary/30">
        <SectionReveal className="text-center mb-8" hapticType="notification">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Common Questions</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Everything you need to know about web haptics.</p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <FAQSection />
        </SectionReveal>
      </section>

      {/* Footer */}
      <footer className="px-5 py-8 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                <Fingerprint className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-foreground">TrueHaptics</span>
            </div>
            <nav className="flex items-center gap-6 text-xs text-muted-foreground font-heading">
              <a href="#playground" className="hover:text-foreground transition-colors" onClick={() => trigger("click" as any)}>Playground</a>
              <a href="#integration" className="hover:text-foreground transition-colors" onClick={() => trigger("click" as any)}>Integration</a>
              <a href="#code" className="hover:text-foreground transition-colors" onClick={() => trigger("click" as any)}>Code</a>
            </nav>
            <p className="text-xs text-muted-foreground/60 font-heading">
              &copy; 2026 TrueHaptics
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function QuickStartBlock() {
  const { trigger } = useHaptics();
  const [copied, setCopied] = useState(false);
  const code = `import { trigger } from "./haptics";

// Button click
button.onclick = () => trigger("light");

// Form success
trigger("success");

// Custom pattern
navigator.vibrate([20, 30, 20, 30, 40]);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    trigger("success" as any);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-primary" />
          <span className="font-heading font-semibold text-sm text-foreground">Quick Start</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={handleCopy}
          className="flex items-center gap-1.5 h-7 px-3 rounded-lg bg-secondary text-xs font-heading text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied" : "Copy"}
        </motion.button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs leading-relaxed">
        <code className="font-mono text-foreground/80">{code}</code>
      </pre>
    </div>
  );
}
