import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CYBERPUNK WIRE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "cyberpunk_wire_cat" as any, slug: "neural_jack", label: "Neural Jack", desc: "brain interface plug" },
  { category: "cyberpunk_wire_cat" as any, slug: "hologram_glitch", label: "Hologram Glitch", desc: "display artifact" },
  { category: "cyberpunk_wire_cat" as any, slug: "neon_flicker", label: "Neon Flicker", desc: "sign malfunction" },
  { category: "cyberpunk_wire_cat" as any, slug: "data_stream", label: "Data Stream", desc: "binary flow" },
  { category: "cyberpunk_wire_cat" as any, slug: "synapse_fire", label: "Synapse Fire", desc: "neural transmission" },
  { category: "cyberpunk_wire_cat" as any, slug: "chrome_reflect", label: "Chrome Reflect", desc: "metallic surface" },
  { category: "cyberpunk_wire_cat" as any, slug: "circuit_break", label: "Circuit Break", desc: "overload snap" },
  { category: "cyberpunk_wire_cat" as any, slug: "led_pulse", label: "LED Pulse", desc: "indicator light" },
  { category: "cyberpunk_wire_cat" as any, slug: "wire_spark", label: "Wire Spark", desc: "exposed cable arc" },
  { category: "cyberpunk_wire_cat" as any, slug: "matrix_rain", label: "Matrix Rain", desc: "code cascade" },
  { category: "cyberpunk_wire_cat" as any, slug: "cyberdeck", label: "Cyberdeck", desc: "hacking interface" },
  { category: "cyberpunk_wire_cat" as any, slug: "implant", label: "Implant Buzz", desc: "augmentation hum" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [3, 80, 50, 8, 92, 6, 95, 4, 108, 8, 36, 14, 20, 22, 36, 13, 34, 14, 38, 17, 22, 28],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [9, 8, 6, 34, 41, 43, 5, 11, 6, 41, 31, 3, 41, 25, 46, 5, 43, 40, 36, 29, 31, 32, 24, 31, 44, 22],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [6, 113, 46, 7, 42, 3, 84, 5, 89, 6, 52, 3, 119, 7, 35, 25, 20, 11, 24, 17, 17, 19, 27, 13],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [45, 9, 15, 18, 11, 7, 19, 7, 49, 12, 50, 19, 26, 6, 23, 13],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.74 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.41 },
  { slug: "steady", label: "Steady", vib: 1.38, gap: 1.21 },
  { slug: "surge", label: "Surge", vib: 1.72, gap: 0.82 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.69 },
  { slug: "apex", label: "Apex", vib: 2.42, gap: 0.37 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const cyberpunk_wirePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cyb-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);