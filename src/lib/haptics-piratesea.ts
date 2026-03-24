import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PIRATE SEA COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "pirate_sea_cat" as any, slug: "cannon_fire", label: "Cannon Fire", desc: "broadside volley" },
  { category: "pirate_sea_cat" as any, slug: "anchor_drop", label: "Anchor Drop", desc: "heavy chain descent" },
  { category: "pirate_sea_cat" as any, slug: "plank_walk", label: "Plank Walk", desc: "forced march step" },
  { category: "pirate_sea_cat" as any, slug: "treasure_dig", label: "Treasure Dig", desc: "shovel in sand" },
  { category: "pirate_sea_cat" as any, slug: "sword_clash", label: "Sword Clash", desc: "blade meeting" },
  { category: "pirate_sea_cat" as any, slug: "rum_pour", label: "Rum Pour", desc: "liquid reward" },
  { category: "pirate_sea_cat" as any, slug: "sail_unfurl", label: "Sail Unfurl", desc: "canvas catching wind" },
  { category: "pirate_sea_cat" as any, slug: "crow_nest", label: "Crow Nest", desc: "high point lookout" },
  { category: "pirate_sea_cat" as any, slug: "boarding", label: "Boarding", desc: "ship-to-ship leap" },
  { category: "pirate_sea_cat" as any, slug: "mutiny", label: "Mutiny", desc: "crew uprising tension" },
  { category: "pirate_sea_cat" as any, slug: "kraken_attack", label: "Kraken Attack", desc: "tentacle assault" },
  { category: "pirate_sea_cat" as any, slug: "buried_chest", label: "Buried Chest", desc: "lock mechanism open" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [6, 69, 109, 5, 80, 6, 51, 3, 114, 8, 63, 5, 19, 29, 29, 13, 18, 30, 38, 22],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [47, 27, 39, 16, 18, 14, 17, 19, 50, 9, 38, 14, 33, 13, 39, 11, 24, 16, 10, 10, 45, 24, 49, 21],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [6, 45, 7, 47, 12, 44, 24, 31, 31, 34, 35, 24, 39, 13, 59, 3, 32, 32, 24, 3, 23, 36, 92, 14, 110, 9, 71, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [44, 30, 36, 21, 20, 26, 33, 9, 12, 29, 14, 27, 19, 12, 16, 11, 37, 21, 25, 25, 43, 23],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [14, 53, 9, 32, 18, 47, 30, 28, 26, 15, 33, 23, 20, 12, 28, 11, 79, 3, 69, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.47, gap: 1.72 },
  { slug: "murmur", label: "Murmur", vib: 0.89, gap: 1.44 },
  { slug: "steady", label: "Steady", vib: 1.22, gap: 1.19 },
  { slug: "surge", label: "Surge", vib: 1.76, gap: 0.85 },
  { slug: "fury", label: "Fury", vib: 1.87, gap: 0.64 },
  { slug: "apex", label: "Apex", vib: 2.23, gap: 0.34 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const pirate_seaPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pir-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);