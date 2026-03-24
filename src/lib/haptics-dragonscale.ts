import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * DRAGON SCALE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "dragon_scale_cat" as any, slug: "fire_breath", label: "Fire Breath", desc: "inferno exhalation" },
  { category: "dragon_scale_cat" as any, slug: "wing_beat", label: "Wing Beat", desc: "massive aerial thrust" },
  { category: "dragon_scale_cat" as any, slug: "tail_sweep", label: "Tail Sweep", desc: "devastating swing" },
  { category: "dragon_scale_cat" as any, slug: "scale_shed", label: "Scale Shed", desc: "armor renewal" },
  { category: "dragon_scale_cat" as any, slug: "claw_rake", label: "Claw Rake", desc: "surface gouge" },
  { category: "dragon_scale_cat" as any, slug: "roar_echo", label: "Dragon Roar", desc: "territorial bellow" },
  { category: "dragon_scale_cat" as any, slug: "egg_crack", label: "Egg Crack", desc: "hatching impact" },
  { category: "dragon_scale_cat" as any, slug: "dive_bomb", label: "Dive Bomb", desc: "aerial attack plunge" },
  { category: "dragon_scale_cat" as any, slug: "perch_land", label: "Perch Land", desc: "heavy creature landing" },
  { category: "dragon_scale_cat" as any, slug: "coil_rest", label: "Coil Rest", desc: "serpentine settle" },
  { category: "dragon_scale_cat" as any, slug: "treasure_guard", label: "Treasure Guard", desc: "protective stance" },
  { category: "dragon_scale_cat" as any, slug: "frost_breath", label: "Frost Breath", desc: "ice exhalation" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [46, 13, 41, 15, 15, 27, 29, 12, 20, 7, 46, 30, 14, 9, 25, 15],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [38, 21, 22, 29, 13, 47, 32, 34, 37, 47, 41, 14, 27, 40, 36, 41, 50, 37, 56, 38, 20, 7, 51, 27],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [7, 31, 8, 34, 17, 34, 18, 45, 42, 22, 28, 44, 19, 36, 62, 16, 31, 17, 32, 12, 88, 9, 100, 11, 59, 3, 62, 3, 87, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [12, 10, 50, 11, 12, 9, 45, 28, 48, 26, 46, 18, 41, 7, 33, 5, 46, 7, 19, 10],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.51, gap: 1.72 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.45 },
  { slug: "steady", label: "Steady", vib: 1.38, gap: 1.19 },
  { slug: "surge", label: "Surge", vib: 1.85, gap: 0.88 },
  { slug: "fury", label: "Fury", vib: 2.27, gap: 0.66 },
  { slug: "apex", label: "Apex", vib: 2.35, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const dragon_scalePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `dra-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);