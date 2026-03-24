import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * RIVER DELTA COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "river_delta_cat" as any, slug: "meander", label: "Meander", desc: "winding path" },
  { category: "river_delta_cat" as any, slug: "oxbow", label: "Oxbow", desc: "cutoff loop" },
  { category: "river_delta_cat" as any, slug: "sediment", label: "Sediment", desc: "deposit accumulation" },
  { category: "river_delta_cat" as any, slug: "braided", label: "Braided", desc: "multiple channel" },
  { category: "river_delta_cat" as any, slug: "levee", label: "Levee", desc: "natural bank" },
  { category: "river_delta_cat" as any, slug: "distributary", label: "Distributary", desc: "splitting flow" },
  { category: "river_delta_cat" as any, slug: "estuary", label: "Estuary", desc: "salt-fresh mixing" },
  { category: "river_delta_cat" as any, slug: "wetland", label: "Wetland", desc: "saturated ecology" },
  { category: "river_delta_cat" as any, slug: "floodplain", label: "Floodplain", desc: "overflow zone" },
  { category: "river_delta_cat" as any, slug: "alluvial", label: "Alluvial Fan", desc: "mountain deposit" },
  { category: "river_delta_cat" as any, slug: "erosion", label: "Erosion", desc: "bank wear" },
  { category: "river_delta_cat" as any, slug: "confluence", label: "Confluence", desc: "river junction" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [13, 45, 15, 36, 15, 24, 20, 21, 32, 45, 35, 23, 20, 25, 36, 40, 48, 17, 51, 3, 94, 19, 80, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [4, 44, 18, 51, 21, 21, 14, 29, 20, 23, 45, 26, 38, 42, 42, 23, 40, 42, 40, 19, 73, 5, 28, 17],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [3, 39, 7, 41, 18, 36, 18, 41, 44, 46, 44, 26, 17, 23, 42, 16, 28, 36, 76, 31, 63, 7],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [55, 48, 5, 36, 28, 38, 58, 37, 22, 35, 18, 41, 51, 7, 11, 36, 54, 11, 49, 24, 5, 25, 50, 46, 11, 40, 25, 25, 21, 43, 44, 22, 23, 31, 10, 39, 29, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [54, 31, 44, 39, 46, 7, 48, 45, 9, 14, 19, 44, 40, 16, 31, 32, 20, 33, 29, 25, 13, 14, 54, 16, 26, 29],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [15, 30, 9, 37, 22, 38, 24, 41, 30, 22, 54, 22, 21, 24, 38, 15, 55, 8, 69, 3, 95, 23, 38, 29],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 1.7 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.45 },
  { slug: "steady", label: "Steady", vib: 1.18, gap: 1.06 },
  { slug: "surge", label: "Surge", vib: 1.6, gap: 0.8 },
  { slug: "fury", label: "Fury", vib: 2.14, gap: 0.68 },
  { slug: "apex", label: "Apex", vib: 2.64, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const river_deltaPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `riv-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);