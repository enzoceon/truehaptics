import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MERCURY FLOW COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "mercury_flow_cat" as any, slug: "liquid_metal", label: "Liquid Metal", desc: "silvery flow" },
  { category: "mercury_flow_cat" as any, slug: "amalgam", label: "Amalgam", desc: "metal alloy blend" },
  { category: "mercury_flow_cat" as any, slug: "meniscus", label: "Meniscus", desc: "curved surface tension" },
  { category: "mercury_flow_cat" as any, slug: "retrograde", label: "Retrograde", desc: "backward orbit" },
  { category: "mercury_flow_cat" as any, slug: "quicksilver_drop", label: "Quicksilver Drop", desc: "heavy fluid bead" },
  { category: "mercury_flow_cat" as any, slug: "barometer", label: "Barometer", desc: "pressure measurement" },
  { category: "mercury_flow_cat" as any, slug: "thermometer", label: "Thermometer", desc: "expansion measure" },
  { category: "mercury_flow_cat" as any, slug: "silvering", label: "Silvering", desc: "mirror coating" },
  { category: "mercury_flow_cat" as any, slug: "cinnabar", label: "Cinnabar", desc: "red mercury ore" },
  { category: "mercury_flow_cat" as any, slug: "distillation", label: "Distillation", desc: "vapor collection" },
  { category: "mercury_flow_cat" as any, slug: "capillary", label: "Capillary", desc: "narrow tube rise" },
  { category: "mercury_flow_cat" as any, slug: "density_layer", label: "Density Layer", desc: "stratification" },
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
    pattern: [4, 109, 82, 4, 64, 3, 71, 8, 55, 3, 32, 11, 16, 27, 20, 10, 21, 21, 19, 13],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [7, 11, 34, 40, 53, 9, 31, 42, 33, 46, 44, 6, 41, 37, 52, 38, 35, 12, 52, 3, 20, 40, 57, 40, 23, 26, 34, 43, 55, 38, 40, 37, 17, 8, 40, 46],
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
    pattern: [3, 75, 55, 7, 107, 8, 108, 3, 56, 7, 43, 3, 60, 8, 86, 8, 56, 3, 24, 23, 34, 27, 25, 19, 25, 18, 11, 24, 15, 12, 31, 28, 20, 16],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [6, 55, 7, 56, 13, 23, 20, 32, 29, 25, 24, 40, 39, 21, 45, 26, 27, 21, 83, 30],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [51, 38, 5, 22, 7, 13, 58, 23, 13, 41, 8, 14, 34, 16, 40, 32, 56, 20, 36, 8, 46, 26, 39, 17, 16, 20, 43, 33, 50, 29, 46, 26, 32, 33],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.59, gap: 1.83 },
  { slug: "murmur", label: "Murmur", vib: 1.03, gap: 1.55 },
  { slug: "steady", label: "Steady", vib: 1.29, gap: 1.28 },
  { slug: "surge", label: "Surge", vib: 1.82, gap: 0.94 },
  { slug: "fury", label: "Fury", vib: 2.31, gap: 0.73 },
  { slug: "apex", label: "Apex", vib: 2.64, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mercury_flowPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mer-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);