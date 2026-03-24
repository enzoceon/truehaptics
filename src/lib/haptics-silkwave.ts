import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SILK WAVE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "silk_wave_cat" as any, slug: "satin_glide", label: "Satin Glide", desc: "smooth fabric slide" },
  { category: "silk_wave_cat" as any, slug: "velvet_press", label: "Velvet Press", desc: "soft pile compression" },
  { category: "silk_wave_cat" as any, slug: "chiffon", label: "Chiffon", desc: "transparent flutter" },
  { category: "silk_wave_cat" as any, slug: "cashmere", label: "Cashmere", desc: "warm soft wrap" },
  { category: "silk_wave_cat" as any, slug: "organza", label: "Organza", desc: "crisp sheer layer" },
  { category: "silk_wave_cat" as any, slug: "linen_fold", label: "Linen Fold", desc: "natural fiber crease" },
  { category: "silk_wave_cat" as any, slug: "taffeta", label: "Taffeta", desc: "rustling movement" },
  { category: "silk_wave_cat" as any, slug: "brocade", label: "Brocade", desc: "raised pattern texture" },
  { category: "silk_wave_cat" as any, slug: "damask", label: "Damask", desc: "woven pattern reveal" },
  { category: "silk_wave_cat" as any, slug: "tulle", label: "Tulle", desc: "net fabric gather" },
  { category: "silk_wave_cat" as any, slug: "charmeuse", label: "Charmeuse", desc: "liquid drape" },
  { category: "silk_wave_cat" as any, slug: "tweed", label: "Tweed", desc: "textured wool rough" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [7, 96, 102, 8, 71, 6, 86, 8, 53, 5, 66, 3, 35, 15, 38, 10, 14, 16, 31, 27, 23, 19, 22, 30, 25, 20],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [24, 25, 48, 11, 8, 14, 46, 4, 47, 31, 5, 46, 36, 46, 17, 3, 43, 35, 51, 19, 6, 22, 14, 27, 45, 28, 14, 37, 42, 7],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [11, 6, 5, 13, 59, 20, 34, 3, 19, 11, 59, 14, 43, 5, 53, 13, 31, 22, 16, 32, 26, 29, 29, 36, 42, 44, 31, 19, 49, 3, 59, 38, 52, 34, 46, 20, 33, 7],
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
    pattern: [5, 55, 16, 37, 20, 45, 29, 32, 29, 30, 18, 19, 21, 34, 28, 16, 43, 32, 47, 3, 83, 3],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.46, gap: 1.87 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.62 },
  { slug: "steady", label: "Steady", vib: 1.21, gap: 1.32 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 0.9 },
  { slug: "fury", label: "Fury", vib: 2.09, gap: 0.68 },
  { slug: "apex", label: "Apex", vib: 2.54, gap: 0.31 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const silk_wavePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sil-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);