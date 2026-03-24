import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ARCTIC STORM COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "arctic_storm_cat" as any, slug: "polar_vortex", label: "Polar Vortex", desc: "spinning cold mass" },
  { category: "arctic_storm_cat" as any, slug: "ice_sheet", label: "Ice Sheet", desc: "continental glacier" },
  { category: "arctic_storm_cat" as any, slug: "katabatic", label: "Katabatic", desc: "gravity-driven wind" },
  { category: "arctic_storm_cat" as any, slug: "frost_heave", label: "Frost Heave", desc: "ground ice expansion" },
  { category: "arctic_storm_cat" as any, slug: "ice_fog", label: "Ice Fog", desc: "suspended crystal mist" },
  { category: "arctic_storm_cat" as any, slug: "diamond_dust", label: "Diamond Dust", desc: "floating ice needles" },
  { category: "arctic_storm_cat" as any, slug: "berg_calving", label: "Berg Calving", desc: "iceberg birth crack" },
  { category: "arctic_storm_cat" as any, slug: "frazil", label: "Frazil", desc: "needle ice formation" },
  { category: "arctic_storm_cat" as any, slug: "pressure_ridge", label: "Pressure Ridge", desc: "colliding ice plates" },
  { category: "arctic_storm_cat" as any, slug: "lead_opening", label: "Lead Opening", desc: "ice gap formation" },
  { category: "arctic_storm_cat" as any, slug: "nilas", label: "Nilas", desc: "thin elastic ice" },
  { category: "arctic_storm_cat" as any, slug: "pancake_ice", label: "Pancake Ice", desc: "circular disc formation" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [12, 40, 9, 49, 16, 33, 21, 22, 22, 38, 39, 30, 47, 16, 24, 13, 45, 22, 83, 12, 45, 37, 49, 3, 42, 3, 36, 3, 40, 32, 110, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [34, 10, 47, 10, 13, 29, 41, 7, 39, 16, 26, 16, 50, 14, 39, 27],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [14, 35, 15, 42, 22, 30, 22, 20, 38, 47, 35, 27, 49, 36, 53, 35, 26, 15, 32, 24],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [38, 24, 6, 49, 37, 33, 41, 45, 48, 7, 56, 36, 45, 42, 33, 20, 36, 49, 47, 41, 21, 43, 48, 17, 17, 49, 50, 14],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [7, 99, 65, 3, 81, 7, 43, 5, 64, 7, 100, 8, 27, 24, 25, 27, 23, 13, 18, 22, 15, 18],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 1.98 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.68 },
  { slug: "steady", label: "Steady", vib: 1.24, gap: 1.41 },
  { slug: "surge", label: "Surge", vib: 1.61, gap: 1.0 },
  { slug: "fury", label: "Fury", vib: 1.91, gap: 0.66 },
  { slug: "apex", label: "Apex", vib: 2.35, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const arctic_stormPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `arc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);