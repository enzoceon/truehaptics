import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * THUNDER VALLEY COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "thunder_valley" as any, slug: "rolling_thunder", label: "Rolling Thunder", desc: "distant rumble approach" },
  { category: "thunder_valley" as any, slug: "bolt_strike", label: "Bolt Strike", desc: "direct lightning hit" },
  { category: "thunder_valley" as any, slug: "sheet_light", label: "Sheet Lightning", desc: "sky-wide flash" },
  { category: "thunder_valley" as any, slug: "supercell", label: "Supercell", desc: "rotating storm mass" },
  { category: "thunder_valley" as any, slug: "downburst", label: "Downburst", desc: "air column impact" },
  { category: "thunder_valley" as any, slug: "cumulonimbus", label: "Cumulonimbus", desc: "towering storm cloud" },
  { category: "thunder_valley" as any, slug: "hail_cannon", label: "Hail Cannon", desc: "ice bombardment" },
  { category: "thunder_valley" as any, slug: "thunder_crack", label: "Thunder Crack", desc: "close sharp report" },
  { category: "thunder_valley" as any, slug: "electrical", label: "Electrical Arc", desc: "bridging discharge" },
  { category: "thunder_valley" as any, slug: "static_field", label: "Static Field", desc: "charged atmosphere" },
  { category: "thunder_valley" as any, slug: "updraft", label: "Updraft", desc: "powerful rising column" },
  { category: "thunder_valley" as any, slug: "anvil_cloud", label: "Anvil Cloud", desc: "flat-topped formation" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [6, 72, 62, 4, 71, 4, 51, 5, 89, 7, 108, 3, 119, 6, 65, 6, 118, 7, 35, 21, 36, 22, 37, 16, 14, 24, 31, 15],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [10, 48, 38, 46, 54, 8, 35, 23, 30, 5, 22, 38, 5, 30, 18, 26, 39, 8, 34, 36, 17, 41, 34, 6, 27, 11, 18, 48, 15, 50, 55, 31, 43, 14],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [7, 10, 6, 13, 35, 46, 57, 29, 10, 30, 45, 8, 14, 22, 44, 3, 29, 24, 13, 36, 30, 15, 55, 6, 45, 16, 33, 19],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [57, 11, 27, 47, 35, 6, 13, 50, 60, 48, 43, 50, 14, 41, 31, 10, 11, 10, 14, 21, 16, 14, 31, 12, 18, 38, 25, 34, 56, 17, 59, 19, 12, 26, 16, 46],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [7, 48, 11, 37, 24, 45, 24, 44, 19, 27, 43, 32, 45, 13, 34, 22, 68, 20, 78, 28, 49, 24, 65, 16, 76, 3, 80, 8],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.51, gap: 1.76 },
  { slug: "murmur", label: "Murmur", vib: 0.94, gap: 1.49 },
  { slug: "steady", label: "Steady", vib: 1.29, gap: 1.15 },
  { slug: "surge", label: "Surge", vib: 1.72, gap: 0.78 },
  { slug: "fury", label: "Fury", vib: 2.11, gap: 0.63 },
  { slug: "apex", label: "Apex", vib: 2.57, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const thunder_valleyPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `thu-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);