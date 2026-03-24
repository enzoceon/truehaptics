import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SAMURAI STEEL COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "samurai_steel_cat" as any, slug: "katana_draw", label: "Katana Draw", desc: "blade unsheathing" },
  { category: "samurai_steel_cat" as any, slug: "iaido", label: "Iaido", desc: "single decisive cut" },
  { category: "samurai_steel_cat" as any, slug: "kendo_strike", label: "Kendo Strike", desc: "bamboo sword impact" },
  { category: "samurai_steel_cat" as any, slug: "naginata", label: "Naginata", desc: "polearm sweep arc" },
  { category: "samurai_steel_cat" as any, slug: "shuriken", label: "Shuriken Throw", desc: "spinning star flight" },
  { category: "samurai_steel_cat" as any, slug: "tanto", label: "Tanto", desc: "close combat thrust" },
  { category: "samurai_steel_cat" as any, slug: "bokken", label: "Bokken", desc: "wooden sword practice" },
  { category: "samurai_steel_cat" as any, slug: "tsuba", label: "Tsuba Guard", desc: "deflection ring" },
  { category: "samurai_steel_cat" as any, slug: "saya_click", label: "Saya Click", desc: "scabbard lock" },
  { category: "samurai_steel_cat" as any, slug: "tameshigiri", label: "Tameshigiri", desc: "test cutting" },
  { category: "samurai_steel_cat" as any, slug: "battojutsu", label: "Battojutsu", desc: "draw and cut motion" },
  { category: "samurai_steel_cat" as any, slug: "zanshin", label: "Zanshin", desc: "remaining awareness" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [15, 15, 37, 15, 15, 28, 43, 5, 37, 24, 41, 30, 25, 6, 17, 7, 19, 14, 36, 6, 43, 26, 28, 10, 14, 7, 10, 7],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [10, 43, 6, 25, 33, 43, 25, 12, 25, 45, 28, 4, 33, 49, 57, 3, 46, 49, 16, 47, 21, 22, 33, 14, 57, 39, 29, 44, 59, 8, 17, 43, 6, 46, 11, 30],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [30, 19, 34, 18, 30, 28, 30, 6, 46, 6, 18, 39, 48, 23, 43, 42, 5, 12, 49, 36, 45, 17, 51, 33, 27, 18, 42, 33, 45, 17],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [15, 49, 14, 33, 23, 34, 27, 28, 25, 41, 36, 40, 34, 27, 58, 23, 47, 31, 30, 3, 73, 13, 87, 13],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [3, 94, 59, 3, 82, 7, 71, 6, 108, 8, 32, 14, 21, 18, 19, 18, 17, 20],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [9, 38, 12, 34, 21, 35, 15, 31, 38, 20, 26, 33, 62, 6, 45, 19, 76, 3, 42, 38, 44, 11, 54, 15, 70, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.94 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.65 },
  { slug: "steady", label: "Steady", vib: 1.39, gap: 1.36 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 0.97 },
  { slug: "fury", label: "Fury", vib: 2.13, gap: 0.82 },
  { slug: "apex", label: "Apex", vib: 2.5, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const samurai_steelPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sam-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);