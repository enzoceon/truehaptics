import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * AURORA BOREALIS COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "aurora_borealis_cat" as any, slug: "green_curtain", label: "Green Curtain", desc: "oxygen emission" },
  { category: "aurora_borealis_cat" as any, slug: "purple_arc", label: "Purple Arc", desc: "nitrogen glow" },
  { category: "aurora_borealis_cat" as any, slug: "corona_display", label: "Corona Display", desc: "overhead zenith" },
  { category: "aurora_borealis_cat" as any, slug: "pulsating", label: "Pulsating Aurora", desc: "rhythmic brightness" },
  { category: "aurora_borealis_cat" as any, slug: "diffuse_glow", label: "Diffuse Glow", desc: "widespread faint light" },
  { category: "aurora_borealis_cat" as any, slug: "arc_band", label: "Arc Band", desc: "horizon to horizon" },
  { category: "aurora_borealis_cat" as any, slug: "rays", label: "Aurora Rays", desc: "vertical beam columns" },
  { category: "aurora_borealis_cat" as any, slug: "omega_band", label: "Omega Band", desc: "undulating wave" },
  { category: "aurora_borealis_cat" as any, slug: "breakup", label: "Breakup", desc: "rapid bright morphing" },
  { category: "aurora_borealis_cat" as any, slug: "substorm", label: "Substorm", desc: "magnetic reconnection" },
  { category: "aurora_borealis_cat" as any, slug: "proton_aurora", label: "Proton Aurora", desc: "hydrogen emission" },
  { category: "aurora_borealis_cat" as any, slug: "cusp_aurora", label: "Cusp Aurora", desc: "dayside entry" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [45, 16, 20, 5, 36, 22, 35, 17, 37, 25, 46, 21, 40, 24, 18, 26, 47, 21, 12, 14, 29, 20, 23, 9, 19, 26],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [7, 10, 10, 50, 14, 40, 56, 31, 23, 25, 45, 29, 57, 19, 54, 15, 7, 45, 42, 47, 57, 33, 32, 17, 25, 20, 15, 4],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [3, 78, 89, 3, 91, 6, 103, 6, 71, 7, 89, 6, 79, 4, 112, 5, 39, 30, 33, 18, 21, 21, 19, 14, 24, 17, 39, 16, 23, 23, 19, 18],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [25, 49, 25, 22, 29, 47, 21, 36, 13, 13, 24, 5, 42, 16, 15, 17, 55, 38, 51, 21, 46, 50, 52, 6, 44, 15, 24, 39, 49, 6, 58, 29, 13, 35, 28, 40, 7, 44, 40, 37],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [31, 17, 14, 26, 14, 20, 10, 30, 29, 5, 46, 23, 43, 10, 41, 29, 50, 24],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [6, 98, 112, 6, 67, 5, 93, 7, 91, 3, 41, 6, 55, 5, 67, 5, 99, 6, 22, 16, 16, 22, 30, 21, 26, 16, 35, 26, 38, 16, 35, 24],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.47, gap: 1.71 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.4 },
  { slug: "steady", label: "Steady", vib: 1.23, gap: 1.2 },
  { slug: "surge", label: "Surge", vib: 1.66, gap: 0.95 },
  { slug: "fury", label: "Fury", vib: 1.89, gap: 0.47 },
  { slug: "apex", label: "Apex", vib: 2.5, gap: 0.41 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const aurora_borealisPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `aur-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);