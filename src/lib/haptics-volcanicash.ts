import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VOLCANIC ASH COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "volcanic_ash" as any, slug: "pyroclastic", label: "Pyroclastic", desc: "superheated gas flow" },
  { category: "volcanic_ash" as any, slug: "magma", label: "Magma Rise", desc: "molten rock ascent" },
  { category: "volcanic_ash" as any, slug: "tephra", label: "Tephra", desc: "airborne volcanic debris" },
  { category: "volcanic_ash" as any, slug: "caldera", label: "Caldera", desc: "collapsed crater basin" },
  { category: "volcanic_ash" as any, slug: "lahar", label: "Lahar", desc: "volcanic mudflow surge" },
  { category: "volcanic_ash" as any, slug: "fumarole", label: "Fumarole", desc: "steam vent hiss" },
  { category: "volcanic_ash" as any, slug: "obsidian_flow", label: "Obsidian Flow", desc: "glassy lava river" },
  { category: "volcanic_ash" as any, slug: "pumice_rain", label: "Pumice Rain", desc: "floating stone shower" },
  { category: "volcanic_ash" as any, slug: "volcanic_bomb", label: "Volcanic Bomb", desc: "ejected molten mass" },
  { category: "volcanic_ash" as any, slug: "aa_lava", label: "Aa Lava", desc: "rough jagged flow" },
  { category: "volcanic_ash" as any, slug: "pahoehoe", label: "Pahoehoe", desc: "smooth ropy surface" },
  { category: "volcanic_ash" as any, slug: "eruption_col", label: "Eruption Column", desc: "towering ash plume" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 78, 68, 6, 98, 7, 96, 7, 83, 8, 95, 4, 49, 7, 99, 5, 65, 8, 29, 11, 18, 13, 15, 26, 33, 14, 35, 13, 14, 21, 21, 28],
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
    pattern: [38, 20, 13, 27, 19, 29, 11, 29, 31, 13, 30, 29, 27, 5, 21, 28, 37, 7, 26, 22, 10, 10],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [44, 18, 37, 9, 43, 29, 36, 28, 30, 12, 25, 14, 45, 16, 22, 16, 46, 24, 10, 14, 14, 13, 28, 19],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [18, 9, 15, 13, 37, 23, 35, 25, 33, 22, 15, 30, 46, 26, 36, 9, 20, 20, 41, 25, 28, 20, 31, 21, 29, 9, 48, 20],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [10, 14, 38, 25, 39, 47, 7, 14, 21, 49, 47, 16, 13, 19, 48, 21, 20, 22, 58, 28, 14, 29, 13, 42],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [46, 8, 41, 41, 50, 37, 35, 20, 19, 17, 19, 36, 44, 27, 52, 19, 21, 13, 19, 49, 26, 3, 23, 25, 22, 13, 30, 49, 30, 50, 51, 46],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.54, gap: 1.97 },
  { slug: "murmur", label: "Murmur", vib: 0.99, gap: 1.68 },
  { slug: "steady", label: "Steady", vib: 1.39, gap: 1.35 },
  { slug: "surge", label: "Surge", vib: 1.85, gap: 1.21 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.65 },
  { slug: "apex", label: "Apex", vib: 2.67, gap: 0.61 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const volcanic_ashPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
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