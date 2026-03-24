import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * FRACTAL GEOMETRY COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "fractal_geo_cat" as any, slug: "mandelbrot", label: "Mandelbrot", desc: "infinite boundary zoom" },
  { category: "fractal_geo_cat" as any, slug: "julia_set", label: "Julia Set", desc: "connected iteration" },
  { category: "fractal_geo_cat" as any, slug: "sierpinski", label: "Sierpinski", desc: "triangular recursion" },
  { category: "fractal_geo_cat" as any, slug: "koch_snow", label: "Koch Snowflake", desc: "infinite perimeter" },
  { category: "fractal_geo_cat" as any, slug: "menger", label: "Menger Sponge", desc: "cubic recursion" },
  { category: "fractal_geo_cat" as any, slug: "cantor", label: "Cantor Dust", desc: "interval removal" },
  { category: "fractal_geo_cat" as any, slug: "dragon_curve", label: "Dragon Curve", desc: "paper fold iteration" },
  { category: "fractal_geo_cat" as any, slug: "barnsley", label: "Barnsley Fern", desc: "natural recursion" },
  { category: "fractal_geo_cat" as any, slug: "lyapunov", label: "Lyapunov", desc: "stability boundary" },
  { category: "fractal_geo_cat" as any, slug: "lorenz", label: "Lorenz Attractor", desc: "chaotic orbit" },
  { category: "fractal_geo_cat" as any, slug: "strange", label: "Strange Attractor", desc: "complex trajectory" },
  { category: "fractal_geo_cat" as any, slug: "bifurcation", label: "Bifurcation", desc: "period doubling" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [15, 38, 18, 48, 27, 27, 25, 47, 25, 45, 50, 33, 55, 34, 52, 28, 54, 3, 68, 31, 34, 5, 80, 7, 39, 3, 76, 13, 77, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [3, 94, 41, 6, 113, 5, 49, 7, 77, 8, 64, 7, 46, 5, 117, 5, 118, 6, 29, 13, 21, 10, 31, 28, 34, 19, 16, 17, 25, 20],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [5, 68, 55, 8, 117, 8, 63, 4, 59, 5, 70, 6, 63, 6, 77, 4, 27, 14, 17, 20, 28, 11, 31, 19],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [3, 87, 85, 7, 56, 6, 76, 6, 119, 5, 28, 22, 39, 22, 12, 30, 10, 10, 28, 13, 16, 10],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [31, 4, 52, 23, 49, 6, 42, 33, 34, 5, 28, 47, 25, 32, 31, 22, 33, 30, 35, 39, 31, 20, 19, 19, 28, 4, 46, 42, 27, 22, 47, 5, 41, 44, 46, 8, 56, 9, 48, 8],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.85 },
  { slug: "murmur", label: "Murmur", vib: 0.89, gap: 1.58 },
  { slug: "steady", label: "Steady", vib: 1.39, gap: 1.3 },
  { slug: "surge", label: "Surge", vib: 1.66, gap: 1.08 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.8 },
  { slug: "apex", label: "Apex", vib: 2.31, gap: 0.5 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const fractal_geoPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `fra-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);