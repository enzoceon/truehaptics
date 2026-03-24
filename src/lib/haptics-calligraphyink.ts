import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CALLIGRAPHY INK COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "calligraphy_ink_cat" as any, slug: "thick_stroke", label: "Thick Stroke", desc: "broad nib press" },
  { category: "calligraphy_ink_cat" as any, slug: "thin_line", label: "Thin Line", desc: "hairline trace" },
  { category: "calligraphy_ink_cat" as any, slug: "flourish", label: "Flourish", desc: "decorative swirl" },
  { category: "calligraphy_ink_cat" as any, slug: "dot", label: "Ink Dot", desc: "point placement" },
  { category: "calligraphy_ink_cat" as any, slug: "crossbar", label: "Crossbar", desc: "horizontal traverse" },
  { category: "calligraphy_ink_cat" as any, slug: "ascender", label: "Ascender", desc: "upward stroke" },
  { category: "calligraphy_ink_cat" as any, slug: "descender", label: "Descender", desc: "downward extension" },
  { category: "calligraphy_ink_cat" as any, slug: "serif", label: "Serif", desc: "terminal detail" },
  { category: "calligraphy_ink_cat" as any, slug: "ligature", label: "Ligature", desc: "character join" },
  { category: "calligraphy_ink_cat" as any, slug: "counter", label: "Counter", desc: "enclosed space" },
  { category: "calligraphy_ink_cat" as any, slug: "swash", label: "Swash", desc: "exaggerated terminal" },
  { category: "calligraphy_ink_cat" as any, slug: "ink_splash", label: "Ink Splash", desc: "accidental beauty" },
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
    pattern: [8, 117, 108, 6, 111, 5, 40, 4, 66, 3, 76, 7, 11, 20, 15, 28, 19, 10, 26, 29, 24, 18, 18, 22, 19, 11, 13, 30],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [13, 52, 18, 55, 14, 39, 32, 29, 27, 41, 14, 10, 28, 24, 46, 3, 39, 17, 57, 3, 84, 25, 52, 17, 32, 3, 57, 34],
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
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [12, 32, 11, 27, 31, 44, 23, 49, 20, 42, 48, 15, 55, 16, 56, 29, 79, 37, 40, 17, 54, 15],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.54, gap: 1.82 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.52 },
  { slug: "steady", label: "Steady", vib: 1.26, gap: 1.19 },
  { slug: "surge", label: "Surge", vib: 1.64, gap: 0.99 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.52 },
  { slug: "apex", label: "Apex", vib: 2.35, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const calligraphy_inkPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cal-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);