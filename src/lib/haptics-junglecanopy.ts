import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * JUNGLE CANOPY COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "jungle_canopy_cat" as any, slug: "howler", label: "Howler Monkey", desc: "territorial dawn call" },
  { category: "jungle_canopy_cat" as any, slug: "jaguar", label: "Jaguar Prowl", desc: "apex predator stealth" },
  { category: "jungle_canopy_cat" as any, slug: "anaconda", label: "Anaconda", desc: "constricting coil" },
  { category: "jungle_canopy_cat" as any, slug: "macaw", label: "Macaw Flight", desc: "colorful wing beat" },
  { category: "jungle_canopy_cat" as any, slug: "poison_dart", label: "Poison Dart", desc: "toxic frog warning" },
  { category: "jungle_canopy_cat" as any, slug: "vine_swing", label: "Vine Swing", desc: "canopy traversal" },
  { category: "jungle_canopy_cat" as any, slug: "rain_drip", label: "Rain Drip", desc: "leaf water cascade" },
  { category: "jungle_canopy_cat" as any, slug: "beetle_click", label: "Beetle Click", desc: "mandible snap" },
  { category: "jungle_canopy_cat" as any, slug: "cicada", label: "Cicada", desc: "deafening chorus" },
  { category: "jungle_canopy_cat" as any, slug: "tree_fall", label: "Tree Fall", desc: "canopy gap creation" },
  { category: "jungle_canopy_cat" as any, slug: "army_ant", label: "Army Ant", desc: "marching colony wave" },
  { category: "jungle_canopy_cat" as any, slug: "toucan", label: "Toucan Call", desc: "echoing beak horn" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [4, 30, 7, 31, 16, 52, 32, 31, 42, 47, 50, 43, 52, 11, 67, 11, 31, 12, 49, 5, 61, 3],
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
    pattern: [3, 31, 16, 44, 28, 49, 16, 24, 34, 44, 47, 40, 32, 3, 47, 43, 51, 11, 79, 20, 89, 19],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [13, 31, 10, 41, 21, 47, 24, 51, 17, 30, 49, 12, 53, 26, 37, 38, 78, 14, 24, 24, 34, 4],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [11, 15, 39, 13, 45, 13, 32, 21, 41, 24, 16, 13, 46, 18, 15, 9, 13, 15, 46, 25],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.74 },
  { slug: "murmur", label: "Murmur", vib: 0.99, gap: 1.41 },
  { slug: "steady", label: "Steady", vib: 1.38, gap: 1.17 },
  { slug: "surge", label: "Surge", vib: 1.82, gap: 0.96 },
  { slug: "fury", label: "Fury", vib: 2.35, gap: 0.68 },
  { slug: "apex", label: "Apex", vib: 2.69, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const jungle_canopyPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `jun-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);