import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PENDULUM CLOCK COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "pendulum_clock_cat" as any, slug: "tick", label: "Tick", desc: "escape wheel tooth" },
  { category: "pendulum_clock_cat" as any, slug: "tock", label: "Tock", desc: "return swing" },
  { category: "pendulum_clock_cat" as any, slug: "chime_strike", label: "Chime Strike", desc: "hour announcement" },
  { category: "pendulum_clock_cat" as any, slug: "weight_drop", label: "Weight Drop", desc: "energy descent" },
  { category: "pendulum_clock_cat" as any, slug: "spring_wind", label: "Spring Wind", desc: "mainspring tension" },
  { category: "pendulum_clock_cat" as any, slug: "balance_wheel", label: "Balance Wheel", desc: "oscillation" },
  { category: "pendulum_clock_cat" as any, slug: "fusee", label: "Fusee", desc: "equalizing cone" },
  { category: "pendulum_clock_cat" as any, slug: "moon_phase", label: "Moon Phase", desc: "lunar indicator" },
  { category: "pendulum_clock_cat" as any, slug: "calendar", label: "Calendar", desc: "date advance" },
  { category: "pendulum_clock_cat" as any, slug: "alarm_ring", label: "Alarm Ring", desc: "set time alert" },
  { category: "pendulum_clock_cat" as any, slug: "jewel_bearing", label: "Jewel Bearing", desc: "friction reduction" },
  { category: "pendulum_clock_cat" as any, slug: "movement", label: "Movement", desc: "complete mechanism" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [30, 20, 13, 30, 27, 18, 40, 21, 13, 14, 27, 17, 40, 5, 21, 26, 33, 7, 26, 6],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [47, 12, 49, 40, 55, 7, 32, 3, 32, 14, 47, 5, 55, 35, 5, 15, 33, 14, 8, 12, 53, 22, 20, 28],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [32, 11, 21, 9, 44, 22, 29, 11, 32, 21, 31, 29, 37, 20, 27, 5, 13, 13, 25, 7, 36, 10],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [8, 75, 83, 5, 66, 7, 64, 8, 84, 6, 52, 5, 25, 14, 11, 21, 35, 10, 16, 22, 13, 10, 34, 20, 18, 19],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [9, 49, 14, 30, 28, 26, 21, 35, 22, 18, 14, 33, 33, 24, 58, 31, 20, 26, 67, 18, 53, 20, 42, 3, 37, 3],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [6, 91, 79, 3, 113, 7, 73, 4, 96, 8, 51, 4, 37, 15, 29, 11, 22, 15, 32, 14, 21, 24, 27, 15],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [8, 119, 109, 8, 70, 8, 67, 4, 78, 8, 73, 4, 73, 4, 22, 10, 14, 12, 29, 28, 29, 28, 40, 15, 28, 27],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.57, gap: 1.76 },
  { slug: "murmur", label: "Murmur", vib: 0.97, gap: 1.45 },
  { slug: "steady", label: "Steady", vib: 1.41, gap: 1.17 },
  { slug: "surge", label: "Surge", vib: 1.71, gap: 0.89 },
  { slug: "fury", label: "Fury", vib: 2.08, gap: 0.58 },
  { slug: "apex", label: "Apex", vib: 2.52, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const pendulum_clockPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pen-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);