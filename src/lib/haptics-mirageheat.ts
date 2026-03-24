import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MIRAGE HEAT COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "mirage_heat_cat" as any, slug: "shimmer_road", label: "Road Shimmer", desc: "heated air lens" },
  { category: "mirage_heat_cat" as any, slug: "fata_morgana_m", label: "Fata Morgana", desc: "superior mirage" },
  { category: "mirage_heat_cat" as any, slug: "heat_haze", label: "Heat Haze", desc: "convection distortion" },
  { category: "mirage_heat_cat" as any, slug: "sun_dog", label: "Sun Dog", desc: "atmospheric halo" },
  { category: "mirage_heat_cat" as any, slug: "green_flash", label: "Green Flash", desc: "sunset spectrum" },
  { category: "mirage_heat_cat" as any, slug: "heat_lightning", label: "Heat Lightning", desc: "distant storm" },
  { category: "mirage_heat_cat" as any, slug: "glory_ring", label: "Glory Ring", desc: "backscatter ring" },
  { category: "mirage_heat_cat" as any, slug: "brocken", label: "Brocken Specter", desc: "shadow projection" },
  { category: "mirage_heat_cat" as any, slug: "crepuscular", label: "Crepuscular Rays", desc: "sunbeam through cloud" },
  { category: "mirage_heat_cat" as any, slug: "corona_sun", label: "Sun Corona", desc: "diffraction ring" },
  { category: "mirage_heat_cat" as any, slug: "zodiacal", label: "Zodiacal Light", desc: "interplanetary dust" },
  { category: "mirage_heat_cat" as any, slug: "airglow", label: "Airglow", desc: "atmospheric emission" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [29, 38, 42, 39, 29, 3, 38, 38, 42, 10, 21, 33, 13, 6, 11, 28, 17, 16, 13, 17, 57, 7, 15, 34, 13, 22, 37, 18, 57, 44, 33, 50, 48, 32, 60, 30, 7, 8, 32, 36],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [15, 60, 20, 41, 22, 30, 31, 51, 47, 30, 45, 48, 40, 30, 43, 16, 39, 30, 49, 22, 82, 3, 85, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [37, 39, 7, 19, 8, 16, 37, 12, 34, 33, 26, 26, 54, 38, 20, 47, 47, 43, 46, 27, 37, 32, 53, 22, 7, 24, 25, 42, 5, 4],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [24, 8, 13, 13, 22, 9, 34, 9, 49, 7, 26, 20, 44, 5, 39, 6],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [56, 47, 57, 47, 53, 22, 33, 27, 34, 31, 25, 25, 5, 43, 8, 40, 29, 11, 21, 25, 38, 41, 28, 50, 37, 47, 26, 46],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [5, 48, 10, 43, 13, 44, 29, 28, 21, 44, 22, 27, 18, 3, 29, 33, 58, 23, 72, 23, 54, 28],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.46, gap: 1.94 },
  { slug: "murmur", label: "Murmur", vib: 0.83, gap: 1.68 },
  { slug: "steady", label: "Steady", vib: 1.24, gap: 1.29 },
  { slug: "surge", label: "Surge", vib: 1.78, gap: 1.1 },
  { slug: "fury", label: "Fury", vib: 2.22, gap: 0.81 },
  { slug: "apex", label: "Apex", vib: 2.52, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mirage_heatPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mir-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);