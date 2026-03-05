import { motion } from "framer-motion";
import { Fingerprint, Smartphone, Code2, Layers, Gauge, Palette, Wifi, Zap } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import HapticPlayground from "@/components/HapticPlayground";
import PatternBuilder from "@/components/PatternBuilder";
import CodeExamples from "@/components/CodeExamples";
import FAQSection from "@/components/FAQSection";
import { useHaptics } from "@/hooks/useHaptics";

const features = [
  { icon: Fingerprint, title: "20+ Patterns", desc: "Pre-built haptic patterns from light taps to SOS signals", gradient: "gradient-primary" },
  { icon: Smartphone, title: "Mobile-First", desc: "Optimized for touch devices with full safe-area support", gradient: "gradient-accent" },
  { icon: Code2, title: "Copy & Use", desc: "Production-ready code snippets you can drop into any project", gradient: "gradient-success" },
  { icon: Layers, title: "Pattern Builder", desc: "Design custom vibration sequences with visual feedback", gradient: "gradient-warning" },
  { icon: Gauge, title: "Zero Dependencies", desc: "Lightweight utility built on the native Vibration API", gradient: "gradient-info" },
  { icon: Palette, title: "Visual Preview", desc: "See haptic patterns visualized even on unsupported devices", gradient: "gradient-primary" },
];

export default function Index() {
  const { trigger, isSupported, isMobile } = useHaptics();

  return (
    <div className="full-screen bg-background overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }} />

        {/* Gradient orbs */}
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
            The ultimate haptic feedback playground. Feel, build, and ship vibration patterns for the mobile web.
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
                trigger("medium");
                document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 px-8 rounded-xl gradient-primary text-primary-foreground font-heading font-semibold text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow"
            >
              Try It Now
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                trigger("light");
                document.getElementById("code")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 px-8 rounded-xl border border-border bg-card text-foreground font-heading font-semibold text-sm hover:bg-secondary transition-colors"
            >
              View Code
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

        {/* Scroll indicator */}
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
      <section className="px-6 py-20 md:py-28">
        <SectionReveal className="text-center mb-14" hapticType="light">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Built for Real Haptic Experiences</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Everything you need to add professional haptic feedback to your web applications.</p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <SectionReveal key={i} delay={i * 0.08} hapticType="click">
              <motion.div
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => trigger("light")}
                className="rounded-xl border border-border p-6 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer h-full"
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
      <section id="playground" className="px-6 py-20 md:py-28 bg-secondary/30">
        <SectionReveal className="text-center mb-10" hapticType="medium">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Haptic Playground</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Tap any pattern to feel it. Each button triggers a unique vibration on supported devices.</p>
        </SectionReveal>

        <SectionReveal className="max-w-4xl mx-auto" delay={0.1}>
          <HapticPlayground />
        </SectionReveal>
      </section>

      {/* Pattern Builder */}
      <section className="px-6 py-20 md:py-28">
        <SectionReveal className="text-center mb-10" hapticType="selection">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Pattern Builder</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Design your own vibration sequences. Adjust timing, preview the waveform, and copy the code.</p>
        </SectionReveal>

        <SectionReveal className="max-w-2xl mx-auto" delay={0.1}>
          <PatternBuilder />
        </SectionReveal>
      </section>

      {/* Code Examples */}
      <section id="code" className="px-6 py-20 md:py-28 bg-secondary/30">
        <SectionReveal className="text-center mb-10" hapticType="light">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Drop-In Code</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Copy production-ready snippets and integrate haptic feedback in minutes.</p>
        </SectionReveal>

        <SectionReveal className="max-w-4xl mx-auto" delay={0.1}>
          <CodeExamples />
        </SectionReveal>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 md:py-28">
        <SectionReveal className="text-center mb-10" hapticType="notification">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Common Questions</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">Everything you need to know about web haptics.</p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <FAQSection />
        </SectionReveal>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border">
        <SectionReveal hapticType="light">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Fingerprint className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg text-foreground">TrueHaptics</span>
            </div>
            <p className="text-sm text-muted-foreground">The ultimate haptic feedback playground for the modern web.</p>
            <p className="mt-4 text-xs text-muted-foreground/60">Built with the Vibration API. Best experienced on mobile.</p>
          </div>
        </SectionReveal>
      </footer>
    </div>
  );
}
