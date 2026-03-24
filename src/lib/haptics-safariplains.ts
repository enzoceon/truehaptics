import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SAFARI PLAINS COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "safari_plains_cat" as any, slug: "lion_roar", label: "Lion Roar", desc: "pride alpha call" },
  { category: "safari_plains_cat" as any, slug: "elephant", label: "Elephant Charge", desc: "massive ground shake" },
  { category: "safari_plains_cat" as any, slug: "cheetah", label: "Cheetah Sprint", desc: "burst acceleration" },
  { category: "safari_plains_cat" as any, slug: "rhino", label: "Rhino Charge", desc: "horn-first assault" },
  { category: "safari_plains_cat" as any, slug: "giraffe", label: "Giraffe Stride", desc: "tall graceful walk" },
  { category: "safari_plains_cat" as any, slug: "zebra", label: "Zebra Stampede", desc: "striped herd run" },
  { category: "safari_plains_cat" as any, slug: "hippo", label: "Hippo Surge", desc: "water emergence" },
  { category: "safari_plains_cat" as any, slug: "wildebeest", label: "Wildebeest", desc: "migration thunder" },
  { category: "safari_plains_cat" as any, slug: "hyena", label: "Hyena Call", desc: "eerie laugh" },
  { category: "safari_plains_cat" as any, slug: "vulture", label: "Vulture Circle", desc: "patient spiral" },
  { category: "safari_plains_cat" as any, slug: "buffalo", label: "Buffalo Herd", desc: "mass movement" },
  { category: "safari_plains_cat" as any, slug: "gazelle", label: "Gazelle Leap", desc: "evasive bound" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [53, 35, 26, 36, 17, 8, 23, 18, 27, 3, 29, 43, 17, 40, 28, 32, 7, 31, 10, 29, 30, 49, 16, 27, 19, 7, 13, 26, 15, 22, 39, 5, 43, 18, 49, 12],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [11, 39, 18, 39, 16, 31, 24, 19, 26, 43, 20, 17, 54, 30, 33, 3, 44, 40, 46, 42],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [23, 12, 25, 27, 58, 17, 5, 49, 30, 19, 58, 8, 60, 21, 32, 11, 32, 10, 35, 33, 51, 17, 51, 37, 40, 3, 32, 10],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [7, 62, 93, 5, 44, 5, 103, 3, 99, 7, 46, 6, 91, 4, 74, 8, 91, 6, 40, 21, 32, 20, 10, 28, 36, 18, 21, 29, 38, 23],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [26, 24, 24, 44, 26, 5, 27, 6, 56, 28, 7, 42, 52, 21, 26, 21, 19, 33, 7, 40, 32, 23, 6, 50, 56, 28],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [11, 52, 7, 54, 17, 44, 24, 37, 21, 37, 32, 35, 30, 43, 22, 10, 43, 6, 43, 15, 92, 16, 46, 11, 54, 3, 71, 3, 41, 3, 112, 3],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.54, gap: 1.99 },
  { slug: "murmur", label: "Murmur", vib: 0.99, gap: 1.71 },
  { slug: "steady", label: "Steady", vib: 1.38, gap: 1.43 },
  { slug: "surge", label: "Surge", vib: 1.77, gap: 1.09 },
  { slug: "fury", label: "Fury", vib: 2.13, gap: 0.8 },
  { slug: "apex", label: "Apex", vib: 2.64, gap: 0.43 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const safari_plainsPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `saf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);