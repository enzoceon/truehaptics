import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * BLUEPRINT ARCH COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "blueprint_arch_cat" as any, slug: "compass_draw", label: "Compass Draw", desc: "circle inscribe" },
  { category: "blueprint_arch_cat" as any, slug: "protractor", label: "Protractor", desc: "angle measure" },
  { category: "blueprint_arch_cat" as any, slug: "grid_snap", label: "Grid Snap", desc: "alignment lock" },
  { category: "blueprint_arch_cat" as any, slug: "dimension_line", label: "Dimension", desc: "measurement annotation" },
  { category: "blueprint_arch_cat" as any, slug: "section_cut", label: "Section Cut", desc: "internal reveal" },
  { category: "blueprint_arch_cat" as any, slug: "elevation", label: "Elevation", desc: "face view render" },
  { category: "blueprint_arch_cat" as any, slug: "isometric", label: "Isometric", desc: "3D projection" },
  { category: "blueprint_arch_cat" as any, slug: "scale_factor", label: "Scale Factor", desc: "ratio change" },
  { category: "blueprint_arch_cat" as any, slug: "center_line", label: "Center Line", desc: "symmetry axis" },
  { category: "blueprint_arch_cat" as any, slug: "hatching", label: "Hatching", desc: "material pattern fill" },
  { category: "blueprint_arch_cat" as any, slug: "callout", label: "Callout", desc: "detail annotation" },
  { category: "blueprint_arch_cat" as any, slug: "revision_cloud", label: "Revision Cloud", desc: "change highlight" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 109, 97, 6, 77, 5, 47, 8, 46, 5, 24, 21, 38, 25, 10, 28, 12, 19, 15, 10, 13, 19],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [24, 39, 43, 42, 38, 33, 50, 28, 20, 15, 28, 7, 10, 21, 8, 32, 28, 42, 50, 36, 44, 9, 16, 11, 18, 46, 45, 47],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [24, 20, 50, 15, 21, 7, 31, 8, 27, 5, 12, 23, 31, 30, 46, 9, 12, 13],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [30, 27, 19, 6, 40, 39, 30, 37, 5, 41, 42, 10, 41, 42, 16, 17, 27, 49, 45, 18, 56, 42, 28, 35, 31, 36, 17, 31, 52, 41],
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
    pattern: [28, 10, 16, 14, 48, 5, 12, 21, 30, 13, 44, 7, 39, 11, 19, 30, 30, 9],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.97 },
  { slug: "murmur", label: "Murmur", vib: 1.0, gap: 1.64 },
  { slug: "steady", label: "Steady", vib: 1.42, gap: 1.46 },
  { slug: "surge", label: "Surge", vib: 1.75, gap: 0.99 },
  { slug: "fury", label: "Fury", vib: 2.16, gap: 0.81 },
  { slug: "apex", label: "Apex", vib: 2.5, gap: 0.53 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const blueprint_archPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `blu-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);