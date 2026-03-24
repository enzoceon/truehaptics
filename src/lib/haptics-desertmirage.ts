import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * DESERT MIRAGE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "desert_mirage_cat" as any, slug: "sand_devil", label: "Sand Devil", desc: "dust whirlwind" },
  { category: "desert_mirage_cat" as any, slug: "oasis", label: "Oasis", desc: "water shimmer illusion" },
  { category: "desert_mirage_cat" as any, slug: "dune_shift", label: "Dune Shift", desc: "sand mass movement" },
  { category: "desert_mirage_cat" as any, slug: "scorpion", label: "Scorpion Strike", desc: "tail lash" },
  { category: "desert_mirage_cat" as any, slug: "sidewinder", label: "Sidewinder", desc: "lateral snake motion" },
  { category: "desert_mirage_cat" as any, slug: "sandstorm_wall", label: "Sandstorm Wall", desc: "visibility zero" },
  { category: "desert_mirage_cat" as any, slug: "desert_rose", label: "Desert Rose", desc: "mineral formation" },
  { category: "desert_mirage_cat" as any, slug: "mirage_lake", label: "Mirage Lake", desc: "false water reflection" },
  { category: "desert_mirage_cat" as any, slug: "camel_step", label: "Camel Step", desc: "padded desert walk" },
  { category: "desert_mirage_cat" as any, slug: "canyon_echo", label: "Canyon Echo", desc: "sound reflection" },
  { category: "desert_mirage_cat" as any, slug: "mesa_wind", label: "Mesa Wind", desc: "plateau edge gust" },
  { category: "desert_mirage_cat" as any, slug: "salt_flat", label: "Salt Flat", desc: "crystalline crunch" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 56, 10, 37, 21, 46, 23, 25, 22, 24, 43, 13, 21, 32, 43, 3, 68, 3, 50, 23],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [11, 39, 19, 31, 20, 32, 38, 46, 21, 44, 42, 19, 25, 23, 63, 22, 63, 3, 80, 14, 71, 38, 59, 3, 56, 5, 104, 3, 74, 32, 90, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [12, 52, 17, 45, 22, 54, 20, 39, 11, 24, 30, 27, 23, 15, 58, 4, 55, 20, 30, 8, 43, 3, 44, 13, 62, 3, 70, 6, 41, 4, 125, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [13, 43, 49, 29, 11, 50, 15, 34, 27, 6, 58, 42, 10, 32, 57, 11, 32, 44, 42, 26, 16, 21, 22, 22, 9, 20, 55, 7, 59, 36, 22, 18],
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
    pattern: [6, 102, 81, 7, 107, 6, 65, 6, 78, 6, 119, 8, 68, 5, 57, 7, 21, 29, 11, 17, 22, 18, 20, 16, 18, 24],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.57, gap: 1.79 },
  { slug: "murmur", label: "Murmur", vib: 0.94, gap: 1.48 },
  { slug: "steady", label: "Steady", vib: 1.37, gap: 1.16 },
  { slug: "surge", label: "Surge", vib: 1.78, gap: 1.03 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.51 },
  { slug: "apex", label: "Apex", vib: 2.58, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const desert_miragePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `des-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);