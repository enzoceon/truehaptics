import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * STEAMPUNK ENGINE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "steampunk_engine_cat" as any, slug: "brass_gear", label: "Brass Gear", desc: "meshing tooth engagement" },
  { category: "steampunk_engine_cat" as any, slug: "steam_valve", label: "Steam Valve", desc: "pressure release hiss" },
  { category: "steampunk_engine_cat" as any, slug: "clocktower", label: "Clocktower", desc: "massive bell mechanism" },
  { category: "steampunk_engine_cat" as any, slug: "airship", label: "Airship", desc: "propeller drone" },
  { category: "steampunk_engine_cat" as any, slug: "pneumatic", label: "Pneumatic", desc: "compressed air system" },
  { category: "steampunk_engine_cat" as any, slug: "boiler", label: "Boiler", desc: "water to steam conversion" },
  { category: "steampunk_engine_cat" as any, slug: "telegraph", label: "Telegraph", desc: "click-clack message" },
  { category: "steampunk_engine_cat" as any, slug: "governor", label: "Governor", desc: "speed regulation spin" },
  { category: "steampunk_engine_cat" as any, slug: "differential", label: "Differential", desc: "gear ratio change" },
  { category: "steampunk_engine_cat" as any, slug: "piston_drive", label: "Piston Drive", desc: "reciprocating power" },
  { category: "steampunk_engine_cat" as any, slug: "flywheel_spin", label: "Flywheel Spin", desc: "momentum storage" },
  { category: "steampunk_engine_cat" as any, slug: "whistle", label: "Steam Whistle", desc: "shrill alert" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [48, 21, 39, 12, 56, 15, 26, 20, 34, 34, 21, 4, 57, 49, 11, 41, 21, 44, 36, 49, 55, 8, 51, 21],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [6, 55, 21, 46, 13, 43, 25, 41, 29, 25, 24, 21, 29, 38, 42, 16, 70, 28, 67, 20, 34, 3, 41, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 5, 17, 23, 40, 7, 18, 5, 35, 25, 15, 28, 30, 29, 22, 5, 27, 23, 36, 12, 40, 6],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [21, 13, 29, 5, 33, 14, 26, 30, 36, 24, 45, 23, 33, 12, 19, 22, 14, 25, 50, 6, 34, 17],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [31, 12, 37, 14, 56, 41, 7, 5, 42, 24, 54, 8, 11, 13, 19, 32, 21, 37, 60, 9, 5, 7, 9, 10, 60, 11, 45, 38],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [46, 6, 48, 14, 45, 25, 14, 6, 38, 18, 44, 9, 48, 18, 49, 17, 24, 16, 50, 16, 42, 21],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.51, gap: 1.86 },
  { slug: "murmur", label: "Murmur", vib: 0.89, gap: 1.55 },
  { slug: "steady", label: "Steady", vib: 1.29, gap: 1.25 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 1.1 },
  { slug: "fury", label: "Fury", vib: 2.29, gap: 0.84 },
  { slug: "apex", label: "Apex", vib: 2.71, gap: 0.58 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const steampunk_enginePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ste-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);