import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * STORM CHASE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "storm_chase_cat" as any, slug: "wall_cloud", label: "Wall Cloud", desc: "rotation base" },
  { category: "storm_chase_cat" as any, slug: "funnel", label: "Funnel Cloud", desc: "forming tornado" },
  { category: "storm_chase_cat" as any, slug: "inflow_jet", label: "Inflow Jet", desc: "feeding wind" },
  { category: "storm_chase_cat" as any, slug: "mesocyclone", label: "Mesocyclone", desc: "rotating updraft" },
  { category: "storm_chase_cat" as any, slug: "rain_wrap", label: "Rain Wrap", desc: "hidden tornado" },
  { category: "storm_chase_cat" as any, slug: "debris_cloud", label: "Debris Cloud", desc: "ground contact" },
  { category: "storm_chase_cat" as any, slug: "rope_out", label: "Rope Out", desc: "tornado dissipation" },
  { category: "storm_chase_cat" as any, slug: "ef5", label: "EF5", desc: "maximum intensity" },
  { category: "storm_chase_cat" as any, slug: "suction_vortex", label: "Suction Vortex", desc: "sub-tornado rotation" },
  { category: "storm_chase_cat" as any, slug: "storm_relative", label: "Storm Relative", desc: "directional velocity" },
  { category: "storm_chase_cat" as any, slug: "cap_bust", label: "Cap Bust", desc: "convective initiation" },
  { category: "storm_chase_cat" as any, slug: "outflow", label: "Outflow Boundary", desc: "gust front" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [60, 46, 37, 43, 51, 35, 31, 12, 12, 4, 16, 3, 11, 11, 38, 10, 56, 16, 56, 21, 18, 24, 19, 37, 11, 29],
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
    pattern: [28, 32, 41, 28, 58, 25, 59, 21, 18, 8, 60, 34, 48, 50, 5, 22, 5, 22, 31, 31, 33, 35, 12, 8],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [13, 58, 12, 45, 24, 23, 18, 40, 32, 23, 22, 27, 31, 27, 42, 18, 35, 3, 60, 24],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [6, 60, 81, 6, 80, 5, 86, 7, 105, 6, 78, 8, 46, 7, 15, 26, 34, 17, 28, 16, 10, 24, 11, 27, 12, 12],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [24, 14, 24, 30, 39, 28, 22, 27, 31, 5, 29, 14, 45, 5, 17, 15, 50, 9, 40, 19, 16, 20, 16, 7],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.52, gap: 1.76 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.47 },
  { slug: "steady", label: "Steady", vib: 1.27, gap: 1.16 },
  { slug: "surge", label: "Surge", vib: 1.66, gap: 0.89 },
  { slug: "fury", label: "Fury", vib: 2.18, gap: 0.76 },
  { slug: "apex", label: "Apex", vib: 2.71, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const storm_chasePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sto-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);