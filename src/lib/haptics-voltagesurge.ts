import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VOLTAGE SURGE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "voltage_surge_cat" as any, slug: "capacitor", label: "Capacitor", desc: "charge and release" },
  { category: "voltage_surge_cat" as any, slug: "resistor", label: "Resistor", desc: "current resistance" },
  { category: "voltage_surge_cat" as any, slug: "transformer", label: "Transformer", desc: "voltage conversion" },
  { category: "voltage_surge_cat" as any, slug: "rectifier", label: "Rectifier", desc: "AC to DC" },
  { category: "voltage_surge_cat" as any, slug: "oscillator", label: "Oscillator", desc: "frequency generation" },
  { category: "voltage_surge_cat" as any, slug: "amplifier", label: "Amplifier", desc: "signal boost" },
  { category: "voltage_surge_cat" as any, slug: "transistor", label: "Transistor", desc: "switching gate" },
  { category: "voltage_surge_cat" as any, slug: "inductor", label: "Inductor", desc: "magnetic energy store" },
  { category: "voltage_surge_cat" as any, slug: "diode", label: "Diode", desc: "one-way flow" },
  { category: "voltage_surge_cat" as any, slug: "relay", label: "Relay", desc: "electromagnetic switch" },
  { category: "voltage_surge_cat" as any, slug: "fuse_blow", label: "Fuse Blow", desc: "overcurrent break" },
  { category: "voltage_surge_cat" as any, slug: "ground_fault", label: "Ground Fault", desc: "earth connection" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [30, 47, 32, 25, 19, 30, 57, 18, 19, 20, 35, 43, 26, 12, 11, 45, 7, 28, 5, 31, 32, 44, 14, 18, 39, 14, 17, 20, 16, 25, 10, 49, 32, 31, 34, 27, 15, 27],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [4, 78, 107, 6, 65, 4, 62, 8, 57, 5, 76, 5, 41, 7, 19, 16, 38, 23, 13, 18, 34, 10, 33, 29, 11, 12, 27, 22],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [24, 30, 43, 32, 42, 16, 47, 38, 17, 37, 36, 20, 52, 23, 57, 34, 28, 48, 20, 24, 18, 19, 15, 32, 51, 4, 5, 48, 37, 5, 53, 31, 59, 35, 48, 46, 40, 26],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [36, 11, 28, 41, 55, 20, 35, 34, 31, 30, 54, 16, 6, 34, 60, 10, 6, 9, 22, 4, 35, 35, 10, 29, 59, 19, 30, 47, 12, 16],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.55, gap: 1.74 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.46 },
  { slug: "steady", label: "Steady", vib: 1.44, gap: 1.13 },
  { slug: "surge", label: "Surge", vib: 1.85, gap: 0.83 },
  { slug: "fury", label: "Fury", vib: 2.02, gap: 0.67 },
  { slug: "apex", label: "Apex", vib: 2.75, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const voltage_surgePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vol-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);