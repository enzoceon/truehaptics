import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MAGNET FIELD COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "magnet_field_cat" as any, slug: "attract", label: "Attraction", desc: "opposite pole pull" },
  { category: "magnet_field_cat" as any, slug: "repel", label: "Repulsion", desc: "same pole push" },
  { category: "magnet_field_cat" as any, slug: "flux", label: "Flux Lines", desc: "invisible field path" },
  { category: "magnet_field_cat" as any, slug: "domain", label: "Domain Align", desc: "atomic ordering" },
  { category: "magnet_field_cat" as any, slug: "induction", label: "Induction", desc: "current generation" },
  { category: "magnet_field_cat" as any, slug: "hysteresis", label: "Hysteresis", desc: "magnetic memory" },
  { category: "magnet_field_cat" as any, slug: "gauss", label: "Gauss Pulse", desc: "field strength burst" },
  { category: "magnet_field_cat" as any, slug: "dipole", label: "Dipole", desc: "two-pole system" },
  { category: "magnet_field_cat" as any, slug: "ferrite", label: "Ferrite", desc: "magnetic ceramic" },
  { category: "magnet_field_cat" as any, slug: "eddy_current", label: "Eddy Current", desc: "circular flow" },
  { category: "magnet_field_cat" as any, slug: "saturation", label: "Saturation", desc: "maximum field" },
  { category: "magnet_field_cat" as any, slug: "remnance", label: "Remanence", desc: "residual magnetism" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [18, 25, 30, 21, 34, 11, 10, 27, 41, 30, 25, 24, 29, 29, 39, 8],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [11, 53, 15, 28, 18, 28, 16, 28, 19, 43, 40, 25, 54, 14, 69, 15, 43, 17, 49, 3, 66, 15, 55, 26, 104, 15, 82, 3, 117, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [15, 35, 12, 34, 17, 29, 28, 22, 25, 46, 45, 12, 26, 8, 46, 27, 69, 20, 41, 24, 78, 10, 52, 3, 48, 22],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [11, 38, 14, 32, 23, 43, 21, 39, 35, 24, 24, 7, 34, 22, 61, 25, 62, 18, 23, 41, 55, 28, 90, 3, 97, 19, 43, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [29, 24, 27, 11, 48, 11, 35, 26, 39, 23, 50, 30, 19, 11, 18, 25, 36, 25, 23, 5, 39, 17, 31, 17, 30, 26],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.45, gap: 1.88 },
  { slug: "murmur", label: "Murmur", vib: 0.87, gap: 1.57 },
  { slug: "steady", label: "Steady", vib: 1.35, gap: 1.35 },
  { slug: "surge", label: "Surge", vib: 1.56, gap: 0.97 },
  { slug: "fury", label: "Fury", vib: 2.02, gap: 0.86 },
  { slug: "apex", label: "Apex", vib: 2.38, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const magnet_fieldPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mag-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);