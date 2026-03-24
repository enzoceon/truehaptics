import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * GLACIER CORE COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "glacier_core_cat" as any, slug: "ice_core", label: "Ice Core", desc: "ancient air sample" },
  { category: "glacier_core_cat" as any, slug: "moraine", label: "Moraine", desc: "debris deposit trail" },
  { category: "glacier_core_cat" as any, slug: "cirque", label: "Cirque", desc: "bowl-shaped hollow" },
  { category: "glacier_core_cat" as any, slug: "arete", label: "Arete", desc: "sharp ridge line" },
  { category: "glacier_core_cat" as any, slug: "drumlin", label: "Drumlin", desc: "elongated hill" },
  { category: "glacier_core_cat" as any, slug: "erratic", label: "Erratic", desc: "transported boulder" },
  { category: "glacier_core_cat" as any, slug: "esker", label: "Esker", desc: "sinuous gravel ridge" },
  { category: "glacier_core_cat" as any, slug: "outwash", label: "Outwash", desc: "meltwater deposit" },
  { category: "glacier_core_cat" as any, slug: "kettle", label: "Kettle Lake", desc: "ice block depression" },
  { category: "glacier_core_cat" as any, slug: "till", label: "Till", desc: "unsorted sediment" },
  { category: "glacier_core_cat" as any, slug: "striation", label: "Striation", desc: "scratched bedrock" },
  { category: "glacier_core_cat" as any, slug: "plucking", label: "Plucking", desc: "rock extraction" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [56, 14, 30, 35, 17, 17, 23, 21, 16, 34, 22, 32, 58, 42, 46, 49, 18, 40, 44, 50, 14, 38, 22, 15, 31, 8, 18, 45, 51, 47, 48, 27, 45, 47, 51, 13, 24, 35, 56, 16],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [15, 56, 14, 37, 22, 29, 30, 24, 15, 38, 47, 39, 48, 15, 62, 3, 43, 23, 64, 21, 29, 3, 55, 3, 105, 12],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [16, 20, 41, 7, 43, 23, 47, 20, 27, 25, 27, 16, 42, 27, 32, 21, 20, 20, 46, 30, 16, 20, 36, 20],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [28, 23, 41, 5, 21, 26, 45, 10, 50, 25, 24, 19, 48, 15, 37, 30, 27, 22, 24, 18, 36, 6, 12, 28, 19, 11, 15, 10],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [42, 24, 34, 10, 10, 27, 29, 12, 21, 25, 27, 8, 42, 25, 17, 24],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [8, 100, 98, 7, 87, 6, 79, 5, 57, 3, 107, 7, 51, 8, 87, 7, 84, 8, 38, 18, 37, 12, 11, 13, 22, 30, 23, 26, 29, 13, 31, 26],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.46, gap: 1.76 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.43 },
  { slug: "steady", label: "Steady", vib: 1.2, gap: 1.14 },
  { slug: "surge", label: "Surge", vib: 1.59, gap: 0.92 },
  { slug: "fury", label: "Fury", vib: 1.97, gap: 0.69 },
  { slug: "apex", label: "Apex", vib: 2.26, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const glacier_corePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `gla-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);