import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ORIGAMI FOLD COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "origami_fold_cat" as any, slug: "valley_fold", label: "Valley Fold", desc: "inward crease" },
  { category: "origami_fold_cat" as any, slug: "mountain_fold", label: "Mountain Fold", desc: "outward crease" },
  { category: "origami_fold_cat" as any, slug: "reverse", label: "Reverse Fold", desc: "inside-out" },
  { category: "origami_fold_cat" as any, slug: "squash", label: "Squash Fold", desc: "flattening layer" },
  { category: "origami_fold_cat" as any, slug: "petal_fold", label: "Petal Fold", desc: "flower form emerge" },
  { category: "origami_fold_cat" as any, slug: "rabbit_ear", label: "Rabbit Ear", desc: "triangular point" },
  { category: "origami_fold_cat" as any, slug: "sink_fold", label: "Sink Fold", desc: "internal collapse" },
  { category: "origami_fold_cat" as any, slug: "crimp", label: "Crimp Fold", desc: "zigzag pleat" },
  { category: "origami_fold_cat" as any, slug: "waterbomb", label: "Waterbomb Base", desc: "expandable form" },
  { category: "origami_fold_cat" as any, slug: "bird_base", label: "Bird Base", desc: "crane foundation" },
  { category: "origami_fold_cat" as any, slug: "fish_base", label: "Fish Base", desc: "aquatic form" },
  { category: "origami_fold_cat" as any, slug: "final_shape", label: "Final Shape", desc: "completed sculpture" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [7, 14, 45, 44, 18, 17, 15, 22, 52, 3, 50, 6, 40, 25, 35, 26, 34, 32, 17, 12, 9, 33, 35, 9, 38, 46, 22, 22, 24, 46, 19, 40],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [3, 33, 16, 58, 28, 41, 19, 23, 28, 19, 39, 14, 60, 39, 44, 3, 77, 9, 55, 7, 75, 19, 33, 3, 64, 3, 110, 14, 75, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [3, 104, 40, 3, 117, 4, 48, 3, 76, 3, 27, 16, 30, 24, 26, 28, 37, 10, 18, 20, 21, 20],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [3, 79, 46, 4, 98, 5, 89, 3, 87, 8, 44, 4, 104, 7, 117, 3, 27, 22, 31, 20, 28, 17, 25, 16, 18, 18, 24, 12, 12, 26],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [50, 11, 30, 22, 24, 14, 29, 12, 11, 16, 11, 15, 31, 21, 19, 5, 48, 18, 49, 5, 13, 7, 25, 13, 37, 18, 42, 23],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.52, gap: 1.89 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.62 },
  { slug: "steady", label: "Steady", vib: 1.33, gap: 1.29 },
  { slug: "surge", label: "Surge", vib: 1.79, gap: 1.06 },
  { slug: "fury", label: "Fury", vib: 2.04, gap: 0.78 },
  { slug: "apex", label: "Apex", vib: 2.37, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const origami_foldPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ori-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);