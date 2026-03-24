import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MOSAIC TILE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "mosaic_tile_cat" as any, slug: "tesserae", label: "Tesserae", desc: "individual tile place" },
  { category: "mosaic_tile_cat" as any, slug: "grout", label: "Grout Line", desc: "gap filling" },
  { category: "mosaic_tile_cat" as any, slug: "opus_reg", label: "Opus Regulatum", desc: "grid alignment" },
  { category: "mosaic_tile_cat" as any, slug: "opus_verm", label: "Opus Vermiculatum", desc: "outline follow" },
  { category: "mosaic_tile_cat" as any, slug: "glass_frit", label: "Glass Frit", desc: "vitreous fragment" },
  { category: "mosaic_tile_cat" as any, slug: "smalti", label: "Smalti", desc: "opaque glass" },
  { category: "mosaic_tile_cat" as any, slug: "gold_leaf", label: "Gold Leaf", desc: "metallic tessera" },
  { category: "mosaic_tile_cat" as any, slug: "nibble", label: "Nibble", desc: "tile shaping cut" },
  { category: "mosaic_tile_cat" as any, slug: "andamento", label: "Andamento", desc: "flow direction" },
  { category: "mosaic_tile_cat" as any, slug: "interstice", label: "Interstice", desc: "gap pattern" },
  { category: "mosaic_tile_cat" as any, slug: "emblem", label: "Emblema", desc: "central medallion" },
  { category: "mosaic_tile_cat" as any, slug: "border_pat", label: "Border Pattern", desc: "frame repeat" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 65, 43, 8, 100, 4, 44, 4, 109, 6, 114, 3, 77, 7, 34, 14, 25, 13, 38, 30, 20, 17, 22, 11, 16, 17],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [3, 66, 57, 6, 63, 5, 95, 8, 102, 7, 69, 3, 92, 3, 24, 10, 17, 14, 26, 20, 33, 18, 10, 27, 19, 27],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [11, 26, 32, 10, 25, 27, 19, 18, 17, 23, 51, 17, 12, 30, 15, 28, 43, 40, 54, 43, 18, 15, 17, 22, 26, 22, 44, 43, 20, 22, 33, 14, 36, 25, 39, 9, 27, 37, 50, 3],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [3, 39, 18, 51, 17, 36, 20, 35, 41, 47, 24, 44, 23, 19, 55, 18, 59, 10, 52, 3, 89, 18, 91, 5, 52, 3, 118, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.51, gap: 1.82 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.56 },
  { slug: "steady", label: "Steady", vib: 1.4, gap: 1.29 },
  { slug: "surge", label: "Surge", vib: 1.84, gap: 0.99 },
  { slug: "fury", label: "Fury", vib: 2.13, gap: 0.65 },
  { slug: "apex", label: "Apex", vib: 2.44, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mosaic_tilePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mos-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);