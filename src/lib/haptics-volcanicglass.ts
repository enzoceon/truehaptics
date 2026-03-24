import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VOLCANIC GLASS COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "volcanic_glass_cat" as any, slug: "obsidian_edge_vg", label: "Obsidian Edge", desc: "razor sharp fracture" },
  { category: "volcanic_glass_cat" as any, slug: "pele_hair", label: "Pele Hair", desc: "glass fiber stretch" },
  { category: "volcanic_glass_cat" as any, slug: "pele_tear", label: "Pele Tear", desc: "glass droplet form" },
  { category: "volcanic_glass_cat" as any, slug: "reticulite", label: "Reticulite", desc: "foam glass lattice" },
  { category: "volcanic_glass_cat" as any, slug: "tachylite", label: "Tachylite", desc: "opaque basalt glass" },
  { category: "volcanic_glass_cat" as any, slug: "sideromelane", label: "Sideromelane", desc: "translucent glass" },
  { category: "volcanic_glass_cat" as any, slug: "hyaloclastite", label: "Hyaloclastite", desc: "quenched fragment" },
  { category: "volcanic_glass_cat" as any, slug: "apache_tear", label: "Apache Tear", desc: "nodular glass" },
  { category: "volcanic_glass_cat" as any, slug: "snowflake_ob", label: "Snowflake Obsidian", desc: "crystal inclusion" },
  { category: "volcanic_glass_cat" as any, slug: "mahogany_ob", label: "Mahogany Obsidian", desc: "iron streak" },
  { category: "volcanic_glass_cat" as any, slug: "fire_obsidian", label: "Fire Obsidian", desc: "iridescent layer" },
  { category: "volcanic_glass_cat" as any, slug: "sheen_obsidian", label: "Sheen Obsidian", desc: "metallic luster" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [8, 108, 90, 5, 48, 6, 61, 7, 95, 4, 31, 17, 21, 25, 16, 21, 17, 24, 15, 11],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [4, 89, 65, 3, 108, 6, 67, 7, 62, 8, 53, 5, 60, 5, 51, 3, 36, 10, 30, 18, 19, 26, 34, 27, 13, 16, 39, 19],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [5, 102, 69, 5, 119, 6, 55, 5, 88, 6, 86, 6, 18, 25, 20, 10, 11, 14, 24, 30, 32, 12, 17, 19, 36, 10, 39, 21],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [18, 25, 42, 15, 32, 15, 28, 29, 40, 26, 22, 17, 14, 12, 25, 14, 29, 29],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [5, 60, 115, 8, 61, 3, 102, 6, 118, 6, 88, 6, 106, 3, 78, 3, 45, 4, 13, 20, 16, 14, 13, 12, 14, 27, 18, 16],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [11, 49, 18, 43, 8, 13, 14, 50, 28, 40, 59, 13, 10, 34, 22, 48, 19, 16, 22, 42, 6, 42, 6, 18, 53, 12, 53, 42, 38, 36, 33, 17, 35, 13],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.78 },
  { slug: "murmur", label: "Murmur", vib: 0.98, gap: 1.47 },
  { slug: "steady", label: "Steady", vib: 1.44, gap: 1.15 },
  { slug: "surge", label: "Surge", vib: 1.75, gap: 1.01 },
  { slug: "fury", label: "Fury", vib: 2.04, gap: 0.67 },
  { slug: "apex", label: "Apex", vib: 2.74, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const volcanic_glassPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vol-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);