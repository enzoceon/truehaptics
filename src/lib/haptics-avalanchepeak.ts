import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * AVALANCHE PEAK COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "avalanche_peak" as any, slug: "alpine", label: "Alpine", desc: "alpine peak resonance" },
  { category: "avalanche_peak" as any, slug: "blizzard", label: "Blizzard", desc: "whiteout fury" },
  { category: "avalanche_peak" as any, slug: "snowslide", label: "Snowslide", desc: "cascading snow mass" },
  { category: "avalanche_peak" as any, slug: "frostquake", label: "Frostquake", desc: "ice shelf crack" },
  { category: "avalanche_peak" as any, slug: "glacial", label: "Glacial", desc: "slow ice movement" },
  { category: "avalanche_peak" as any, slug: "permafrost", label: "Permafrost", desc: "frozen earth deep" },
  { category: "avalanche_peak" as any, slug: "crevasse", label: "Crevasse", desc: "deep ice gap echo" },
  { category: "avalanche_peak" as any, slug: "snowdrift", label: "Snowdrift", desc: "wind-blown powder" },
  { category: "avalanche_peak" as any, slug: "icefall", label: "Icefall", desc: "frozen waterfall drop" },
  { category: "avalanche_peak" as any, slug: "polar", label: "Polar", desc: "extreme cold bite" },
  { category: "avalanche_peak" as any, slug: "whiteout", label: "Whiteout", desc: "zero visibility storm" },
  { category: "avalanche_peak" as any, slug: "bergschrund", label: "Bergschrund", desc: "glacier head crack" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 42, 15, 32, 17, 46, 26, 25, 17, 27, 36, 26, 16, 24, 29, 8, 41, 25, 69, 3, 82, 27, 91, 3, 41, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [14, 57, 21, 33, 25, 45, 18, 41, 18, 22, 27, 23, 52, 26, 55, 5, 53, 17, 31, 18],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [49, 9, 47, 28, 23, 22, 46, 15, 12, 32, 17, 24, 33, 28, 55, 6, 40, 48, 12, 20, 11, 43, 12, 15, 17, 24, 15, 48, 59, 12, 35, 6, 36, 42],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [60, 26, 44, 34, 45, 40, 7, 10, 36, 11, 56, 49, 43, 47, 36, 4, 21, 34, 53, 33, 27, 18, 5, 9, 29, 40, 23, 31, 16, 5, 13, 10],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [44, 16, 55, 15, 57, 22, 49, 14, 40, 32, 40, 47, 37, 36, 50, 35, 30, 17, 38, 15, 50, 42, 34, 22],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [5, 68, 55, 7, 84, 8, 64, 5, 88, 7, 61, 3, 55, 8, 16, 14, 17, 22, 38, 19, 16, 23, 38, 19, 27, 28, 17, 18],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [10, 56, 13, 31, 22, 26, 27, 29, 26, 25, 28, 19, 52, 24, 48, 17, 50, 27, 40, 25],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.5, gap: 1.75 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.47 },
  { slug: "steady", label: "Steady", vib: 1.21, gap: 1.16 },
  { slug: "surge", label: "Surge", vib: 1.56, gap: 0.89 },
  { slug: "fury", label: "Fury", vib: 1.93, gap: 0.72 },
  { slug: "apex", label: "Apex", vib: 2.46, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const avalanche_peakPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ava-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);
