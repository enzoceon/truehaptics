import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CRYSTAL MATRIX COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "crystal_matrix_cat" as any, slug: "quartz_hum", label: "Quartz Hum", desc: "piezoelectric resonance" },
  { category: "crystal_matrix_cat" as any, slug: "diamond_cut", label: "Diamond Cut", desc: "precise faceting strike" },
  { category: "crystal_matrix_cat" as any, slug: "amethyst", label: "Amethyst Glow", desc: "purple energy pulse" },
  { category: "crystal_matrix_cat" as any, slug: "ruby_laser", label: "Ruby Laser", desc: "coherent light burst" },
  { category: "crystal_matrix_cat" as any, slug: "emerald", label: "Emerald Vein", desc: "green mineral thread" },
  { category: "crystal_matrix_cat" as any, slug: "sapphire", label: "Sapphire Ring", desc: "deep blue vibration" },
  { category: "crystal_matrix_cat" as any, slug: "topaz", label: "Topaz Flash", desc: "golden mineral spark" },
  { category: "crystal_matrix_cat" as any, slug: "opal", label: "Opal Shimmer", desc: "iridescent color shift" },
  { category: "crystal_matrix_cat" as any, slug: "crystal_grow", label: "Crystal Growth", desc: "lattice formation" },
  { category: "crystal_matrix_cat" as any, slug: "geode_crack", label: "Geode Crack", desc: "hollow rock reveal" },
  { category: "crystal_matrix_cat" as any, slug: "prism_split", label: "Prism Split", desc: "light decomposition" },
  { category: "crystal_matrix_cat" as any, slug: "resonance", label: "Crystal Resonance", desc: "harmonic frequency" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [29, 30, 40, 9, 20, 18, 15, 28, 28, 15, 28, 28, 38, 29, 35, 6, 18, 9],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [5, 120, 78, 6, 84, 4, 41, 3, 53, 4, 16, 18, 32, 29, 30, 25, 24, 27, 28, 27, 37, 28, 10, 30, 37, 30],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [4, 74, 78, 6, 65, 7, 76, 3, 42, 5, 40, 26, 31, 19, 34, 14, 12, 13],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [41, 44, 15, 20, 34, 27, 9, 7, 27, 25, 59, 14, 57, 30, 47, 12, 6, 9, 16, 20, 47, 49, 57, 21, 41, 46, 29, 28, 28, 11, 45, 41],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [11, 7, 37, 6, 40, 17, 31, 14, 17, 26, 34, 5, 32, 17, 21, 30, 43, 30, 14, 23],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [5, 104, 71, 6, 98, 6, 119, 4, 59, 5, 23, 15, 30, 21, 39, 21, 16, 21, 13, 15, 10, 28, 31, 10, 34, 18],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.86 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.54 },
  { slug: "steady", label: "Steady", vib: 1.36, gap: 1.23 },
  { slug: "surge", label: "Surge", vib: 1.79, gap: 0.89 },
  { slug: "fury", label: "Fury", vib: 2.23, gap: 0.82 },
  { slug: "apex", label: "Apex", vib: 2.75, gap: 0.44 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const crystal_matrixPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cry-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);