import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VELOCITY RUSH COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "velocity_rush_cat" as any, slug: "drag_race", label: "Drag Race", desc: "quarter mile burst" },
  { category: "velocity_rush_cat" as any, slug: "land_speed", label: "Land Speed", desc: "flat-out record" },
  { category: "velocity_rush_cat" as any, slug: "slipstream", label: "Slipstream", desc: "draft advantage" },
  { category: "velocity_rush_cat" as any, slug: "chicane", label: "Chicane", desc: "tight turn sequence" },
  { category: "velocity_rush_cat" as any, slug: "apex_turn", label: "Apex Turn", desc: "optimal corner line" },
  { category: "velocity_rush_cat" as any, slug: "pit_stop", label: "Pit Stop", desc: "rapid service" },
  { category: "velocity_rush_cat" as any, slug: "checkered", label: "Checkered Flag", desc: "race completion" },
  { category: "velocity_rush_cat" as any, slug: "burnout", label: "Burnout", desc: "tire smoke start" },
  { category: "velocity_rush_cat" as any, slug: "podium", label: "Podium", desc: "victory celebration" },
  { category: "velocity_rush_cat" as any, slug: "grid_start", label: "Grid Start", desc: "formation launch" },
  { category: "velocity_rush_cat" as any, slug: "safety_car", label: "Safety Car", desc: "controlled pace" },
  { category: "velocity_rush_cat" as any, slug: "drs_open", label: "DRS Open", desc: "drag reduction" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [12, 60, 16, 37, 20, 41, 16, 23, 30, 22, 40, 50, 38, 30, 64, 30, 44, 31, 85, 35, 83, 9, 37, 26, 91, 16],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [19, 8, 41, 32, 26, 15, 45, 22, 46, 19, 32, 29, 44, 41, 19, 26, 11, 3, 46, 6, 5, 41, 43, 21, 60, 13, 13, 5, 42, 31],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [31, 20, 15, 8, 26, 26, 40, 7, 42, 23, 15, 13, 17, 5, 11, 15, 26, 11],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [7, 60, 21, 44, 30, 44, 20, 22, 21, 22, 44, 44, 56, 33, 26, 40, 59, 11, 42, 14, 43, 3, 95, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 1.91 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.64 },
  { slug: "steady", label: "Steady", vib: 1.19, gap: 1.4 },
  { slug: "surge", label: "Surge", vib: 1.66, gap: 1.11 },
  { slug: "fury", label: "Fury", vib: 2.23, gap: 0.76 },
  { slug: "apex", label: "Apex", vib: 2.71, gap: 0.64 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const velocity_rushPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vel-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);