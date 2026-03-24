import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * OCEAN CURRENT COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "ocean_current_cat" as any, slug: "gulf_stream", label: "Gulf Stream", desc: "warm current flow" },
  { category: "ocean_current_cat" as any, slug: "undertow", label: "Undertow", desc: "pulling seaward" },
  { category: "ocean_current_cat" as any, slug: "rip_current", label: "Rip Current", desc: "narrow fast outflow" },
  { category: "ocean_current_cat" as any, slug: "thermohaline", label: "Thermohaline", desc: "density-driven flow" },
  { category: "ocean_current_cat" as any, slug: "upwelling", label: "Upwelling", desc: "deep water rising" },
  { category: "ocean_current_cat" as any, slug: "eddy", label: "Eddy Formation", desc: "circular current" },
  { category: "ocean_current_cat" as any, slug: "tidal_bore", label: "Tidal Bore", desc: "wave up river" },
  { category: "ocean_current_cat" as any, slug: "kelp_sway", label: "Kelp Sway", desc: "underwater forest dance" },
  { category: "ocean_current_cat" as any, slug: "whirlpool", label: "Whirlpool", desc: "rotating water vortex" },
  { category: "ocean_current_cat" as any, slug: "surge", label: "Storm Surge", desc: "coastal water rise" },
  { category: "ocean_current_cat" as any, slug: "longshore", label: "Longshore", desc: "parallel beach flow" },
  { category: "ocean_current_cat" as any, slug: "neap_tide", label: "Neap Tide", desc: "minimal range" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [30, 15, 31, 30, 49, 22, 23, 19, 47, 26, 10, 9, 42, 13, 31, 10, 32, 12, 14, 25, 30, 9, 16, 29, 44, 7],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [5, 23, 55, 29, 43, 7, 51, 21, 39, 4, 28, 47, 56, 25, 56, 36, 31, 37, 11, 47, 59, 45, 42, 25, 54, 50, 17, 45, 46, 49, 20, 10, 55, 43],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [15, 11, 27, 26, 35, 14, 39, 23, 50, 14, 22, 8, 35, 9, 35, 25, 35, 18, 48, 20, 45, 15, 30, 17, 11, 7, 38, 13],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [44, 23, 10, 25, 29, 12, 11, 9, 11, 20, 50, 24, 40, 9, 14, 10, 39, 18, 36, 28],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [21, 14, 16, 7, 27, 12, 41, 10, 22, 15, 26, 19, 30, 18, 38, 27],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [46, 4, 33, 3, 34, 29, 7, 20, 23, 8, 30, 24, 28, 33, 27, 50, 19, 42, 45, 4, 10, 50, 36, 42, 17, 27],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.81 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.54 },
  { slug: "steady", label: "Steady", vib: 1.24, gap: 1.27 },
  { slug: "surge", label: "Surge", vib: 1.85, gap: 0.84 },
  { slug: "fury", label: "Fury", vib: 2.2, gap: 0.72 },
  { slug: "apex", label: "Apex", vib: 2.55, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const ocean_currentPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `oce-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);