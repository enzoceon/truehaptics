import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VIKING RAID COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "viking_raid_cat" as any, slug: "longship", label: "Longship", desc: "oar stroke rhythm" },
  { category: "viking_raid_cat" as any, slug: "berserker", label: "Berserker", desc: "battle frenzy rage" },
  { category: "viking_raid_cat" as any, slug: "shield_wall", label: "Shield Wall", desc: "formation lock" },
  { category: "viking_raid_cat" as any, slug: "war_horn", label: "War Horn", desc: "attack signal blast" },
  { category: "viking_raid_cat" as any, slug: "rune_carve", label: "Rune Carve", desc: "mystic inscription" },
  { category: "viking_raid_cat" as any, slug: "mead_hall", label: "Mead Hall", desc: "feast celebration" },
  { category: "viking_raid_cat" as any, slug: "drakkar", label: "Drakkar", desc: "dragon prow cut" },
  { category: "viking_raid_cat" as any, slug: "axe_throw", label: "Axe Throw", desc: "spinning blade flight" },
  { category: "viking_raid_cat" as any, slug: "fjord_wind", label: "Fjord Wind", desc: "narrow channel gust" },
  { category: "viking_raid_cat" as any, slug: "raid_drum", label: "Raid Drum", desc: "approach rhythm" },
  { category: "viking_raid_cat" as any, slug: "plunder", label: "Plunder", desc: "treasure seize" },
  { category: "viking_raid_cat" as any, slug: "saga_tell", label: "Saga Tell", desc: "story recitation beat" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [43, 16, 10, 21, 43, 16, 26, 19, 11, 16, 50, 20, 11, 12, 28, 8, 11, 9, 19, 23, 18, 28],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [32, 26, 44, 24, 41, 11, 32, 19, 22, 19, 21, 21, 45, 23, 41, 19, 42, 22, 24, 14, 41, 12, 49, 8],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [27, 8, 52, 15, 40, 32, 46, 21, 19, 11, 45, 21, 43, 19, 7, 24, 26, 36, 17, 7, 10, 16, 37, 48, 30, 49, 56, 48, 13, 16, 50, 50, 55, 48, 48, 36, 25, 20],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [24, 28, 12, 13, 12, 28, 32, 17, 19, 7, 38, 19, 38, 20, 21, 10, 45, 27, 17, 13, 33, 19, 37, 28, 27, 9],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [43, 20, 56, 25, 57, 34, 52, 35, 38, 10, 20, 28, 53, 33, 29, 14, 50, 49, 12, 16, 32, 22, 52, 37, 42, 40, 34, 49, 58, 40],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [10, 41, 10, 50, 9, 28, 34, 47, 40, 39, 28, 32, 23, 29, 53, 18, 52, 30, 43, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [15, 12, 27, 8, 18, 12, 19, 15, 41, 18, 36, 30, 17, 30, 43, 22],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.55, gap: 1.88 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.61 },
  { slug: "steady", label: "Steady", vib: 1.42, gap: 1.31 },
  { slug: "surge", label: "Surge", vib: 1.78, gap: 1.04 },
  { slug: "fury", label: "Fury", vib: 2.0, gap: 0.58 },
  { slug: "apex", label: "Apex", vib: 2.31, gap: 0.32 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const viking_raidPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vik-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);