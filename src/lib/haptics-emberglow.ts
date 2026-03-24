import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * EMBER GLOW COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "ember_glow_cat" as any, slug: "smolder", label: "Smolder", desc: "slow burn ember" },
  { category: "ember_glow_cat" as any, slug: "spark_rise", label: "Spark Rise", desc: "ascending fire particle" },
  { category: "ember_glow_cat" as any, slug: "ash_cascade", label: "Ash Cascade", desc: "falling burned flake" },
  { category: "ember_glow_cat" as any, slug: "flame_lick", label: "Flame Lick", desc: "fire tongue extension" },
  { category: "ember_glow_cat" as any, slug: "heat_wave_em", label: "Heat Wave", desc: "radiant warmth pulse" },
  { category: "ember_glow_cat" as any, slug: "charcoal", label: "Charcoal", desc: "compressed heat" },
  { category: "ember_glow_cat" as any, slug: "fire_crack", label: "Fire Crack", desc: "wood splitting in heat" },
  { category: "ember_glow_cat" as any, slug: "ember_bed", label: "Ember Bed", desc: "glowing coal field" },
  { category: "ember_glow_cat" as any, slug: "smoke_curl", label: "Smoke Curl", desc: "rising wisp spiral" },
  { category: "ember_glow_cat" as any, slug: "fire_dance", label: "Fire Dance", desc: "flame choreography" },
  { category: "ember_glow_cat" as any, slug: "backdraft", label: "Backdraft", desc: "oxygen rush explosion" },
  { category: "ember_glow_cat" as any, slug: "wildfire", label: "Wildfire", desc: "uncontrolled spread" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [7, 90, 49, 8, 114, 8, 76, 6, 71, 7, 93, 5, 93, 7, 99, 4, 100, 4, 35, 15, 14, 14, 29, 12, 40, 30],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [5, 87, 108, 6, 79, 8, 78, 3, 66, 5, 73, 4, 108, 6, 32, 27, 39, 19, 37, 20, 31, 24, 36, 20],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [14, 8, 37, 27, 22, 7, 36, 22, 17, 6, 23, 17, 43, 29, 31, 24, 30, 14],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [13, 37, 16, 57, 18, 32, 27, 19, 35, 43, 43, 44, 57, 27, 22, 27, 45, 18, 48, 3, 45, 29, 77, 3, 75, 3, 49, 3, 62, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [50, 23, 35, 9, 49, 7, 25, 20, 11, 10, 36, 23, 11, 22, 19, 28, 31, 25, 32, 20, 19, 17, 15, 20, 27, 12],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.73 },
  { slug: "murmur", label: "Murmur", vib: 1.03, gap: 1.41 },
  { slug: "steady", label: "Steady", vib: 1.48, gap: 1.09 },
  { slug: "surge", label: "Surge", vib: 1.83, gap: 0.87 },
  { slug: "fury", label: "Fury", vib: 2.17, gap: 0.49 },
  { slug: "apex", label: "Apex", vib: 2.57, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const ember_glowPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `emb-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);