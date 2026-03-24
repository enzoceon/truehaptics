import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TEXTILE WEAVE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "textile_weave_cat" as any, slug: "plain_weave", label: "Plain Weave", desc: "over-under basic" },
  { category: "textile_weave_cat" as any, slug: "twill", label: "Twill", desc: "diagonal pattern" },
  { category: "textile_weave_cat" as any, slug: "satin_weave", label: "Satin Weave", desc: "float surface" },
  { category: "textile_weave_cat" as any, slug: "jacquard", label: "Jacquard", desc: "complex pattern loom" },
  { category: "textile_weave_cat" as any, slug: "knit_loop", label: "Knit Loop", desc: "interlocking stitch" },
  { category: "textile_weave_cat" as any, slug: "crochet", label: "Crochet", desc: "hook and loop" },
  { category: "textile_weave_cat" as any, slug: "embroidery", label: "Embroidery", desc: "decorative surface stitch" },
  { category: "textile_weave_cat" as any, slug: "macrame", label: "Macrame", desc: "knotted cord work" },
  { category: "textile_weave_cat" as any, slug: "felt", label: "Felting", desc: "fiber compression" },
  { category: "textile_weave_cat" as any, slug: "lace", label: "Lace", desc: "open work pattern" },
  { category: "textile_weave_cat" as any, slug: "tapestry", label: "Tapestry", desc: "pictorial weave" },
  { category: "textile_weave_cat" as any, slug: "bobbin", label: "Bobbin Work", desc: "twisted thread lace" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [6, 71, 113, 5, 52, 3, 116, 5, 102, 7, 110, 6, 82, 5, 80, 4, 50, 6, 25, 28, 11, 21, 13, 25, 33, 27, 27, 23, 20, 26],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [42, 20, 19, 11, 28, 16, 12, 11, 32, 25, 33, 15, 30, 25, 40, 27, 11, 30, 26, 18],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 18, 13, 10, 49, 25, 30, 27, 42, 15, 33, 20, 16, 14, 19, 30, 34, 6, 37, 24, 25, 21],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [37, 48, 50, 30, 56, 3, 34, 40, 52, 25, 58, 7, 57, 25, 51, 11, 9, 43, 35, 10, 44, 26, 31, 15, 50, 30, 6, 17, 39, 49, 16, 22],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [9, 34, 6, 53, 19, 40, 21, 41, 30, 22, 43, 20, 49, 9, 36, 21, 74, 4, 42, 13, 35, 3, 30, 18, 28, 14],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 1.8 },
  { slug: "murmur", label: "Murmur", vib: 0.84, gap: 1.51 },
  { slug: "steady", label: "Steady", vib: 1.22, gap: 1.16 },
  { slug: "surge", label: "Surge", vib: 1.63, gap: 0.89 },
  { slug: "fury", label: "Fury", vib: 2.06, gap: 0.6 },
  { slug: "apex", label: "Apex", vib: 2.71, gap: 0.48 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const textile_weavePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `tex-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);