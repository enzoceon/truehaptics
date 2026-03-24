import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * GEOGRAPHY MAP COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "geography_map_cat" as any, slug: "contour", label: "Contour", desc: "elevation line" },
  { category: "geography_map_cat" as any, slug: "plateau", label: "Plateau", desc: "flat highland" },
  { category: "geography_map_cat" as any, slug: "valley_geo", label: "Valley", desc: "low ground between" },
  { category: "geography_map_cat" as any, slug: "ridge_line", label: "Ridge Line", desc: "elevated crest" },
  { category: "geography_map_cat" as any, slug: "basin", label: "Basin", desc: "enclosed depression" },
  { category: "geography_map_cat" as any, slug: "isthmus", label: "Isthmus", desc: "narrow land bridge" },
  { category: "geography_map_cat" as any, slug: "peninsula", label: "Peninsula", desc: "water-surrounded land" },
  { category: "geography_map_cat" as any, slug: "archipelago", label: "Archipelago", desc: "island chain" },
  { category: "geography_map_cat" as any, slug: "atoll", label: "Atoll", desc: "coral ring island" },
  { category: "geography_map_cat" as any, slug: "strait", label: "Strait", desc: "narrow water passage" },
  { category: "geography_map_cat" as any, slug: "cape", label: "Cape", desc: "projecting land point" },
  { category: "geography_map_cat" as any, slug: "delta_geo", label: "Delta", desc: "river mouth fan" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [24, 39, 12, 9, 26, 12, 9, 8, 8, 3, 26, 30, 29, 31, 48, 18, 16, 10, 48, 49, 44, 18, 57, 14, 17, 50, 17, 31, 52, 21, 42, 13, 9, 8, 57, 41, 15, 31, 58, 13],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [9, 36, 16, 45, 13, 46, 12, 20, 38, 37, 28, 27, 16, 21, 54, 9, 39, 3, 27, 3, 84, 3, 75, 16, 38, 18, 76, 8, 103, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 18, 45, 13, 20, 6, 37, 8, 10, 30, 35, 26, 37, 30, 19, 26, 24, 13, 31, 29, 16, 25],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [4, 108, 43, 5, 99, 3, 62, 3, 76, 4, 35, 23, 26, 16, 22, 11, 17, 24, 19, 11],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [45, 13, 31, 7, 34, 5, 21, 25, 35, 17, 33, 28, 43, 23, 30, 9, 29, 12, 17, 18, 47, 13],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.98 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.73 },
  { slug: "steady", label: "Steady", vib: 1.27, gap: 1.42 },
  { slug: "surge", label: "Surge", vib: 1.63, gap: 1.12 },
  { slug: "fury", label: "Fury", vib: 2.32, gap: 0.78 },
  { slug: "apex", label: "Apex", vib: 2.54, gap: 0.71 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const geography_mapPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `geo-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);