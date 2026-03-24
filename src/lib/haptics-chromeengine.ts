import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CHROME ENGINE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "chrome_engine_cat" as any, slug: "v8_ignition", label: "V8 Ignition", desc: "eight cylinder fire" },
  { category: "chrome_engine_cat" as any, slug: "turbo_spool", label: "Turbo Spool", desc: "forced induction whine" },
  { category: "chrome_engine_cat" as any, slug: "exhaust_pop", label: "Exhaust Pop", desc: "deceleration backfire" },
  { category: "chrome_engine_cat" as any, slug: "rev_limiter", label: "Rev Limiter", desc: "engine speed cap" },
  { category: "chrome_engine_cat" as any, slug: "gear_shift", label: "Gear Shift", desc: "ratio engagement" },
  { category: "chrome_engine_cat" as any, slug: "brake_lock", label: "Brake Lock", desc: "wheel stop" },
  { category: "chrome_engine_cat" as any, slug: "tire_spin", label: "Tire Spin", desc: "traction loss" },
  { category: "chrome_engine_cat" as any, slug: "nitrous", label: "Nitrous", desc: "chemical boost" },
  { category: "chrome_engine_cat" as any, slug: "downshift", label: "Downshift", desc: "engine brake drop" },
  { category: "chrome_engine_cat" as any, slug: "idle_rumble", label: "Idle Rumble", desc: "resting engine" },
  { category: "chrome_engine_cat" as any, slug: "redline", label: "Redline", desc: "maximum RPM" },
  { category: "chrome_engine_cat" as any, slug: "launch_control", label: "Launch Control", desc: "optimal start" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [8, 33, 10, 51, 9, 30, 22, 30, 42, 25, 15, 17, 62, 34, 53, 19, 78, 36, 51, 10],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [36, 12, 45, 18, 26, 17, 13, 23, 33, 21, 45, 11, 33, 22, 16, 17, 39, 9, 40, 29, 39, 12, 13, 22],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [14, 17, 11, 17, 50, 23, 45, 8, 46, 21, 15, 26, 19, 30, 30, 18, 36, 23, 10, 27, 49, 14, 12, 28, 10, 9],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [52, 34, 39, 15, 30, 31, 26, 38, 32, 39, 46, 11, 59, 12, 29, 25, 27, 14, 22, 46, 53, 16, 56, 12, 37, 16, 38, 35, 35, 40, 37, 30, 12, 40, 8, 36, 19, 43, 55, 28],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [6, 40, 16, 30, 17, 37, 10, 35, 40, 31, 29, 27, 53, 36, 32, 3, 70, 32, 67, 13, 54, 3, 80, 3, 54, 20, 86, 24],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 1.87 },
  { slug: "murmur", label: "Murmur", vib: 0.83, gap: 1.6 },
  { slug: "steady", label: "Steady", vib: 1.3, gap: 1.28 },
  { slug: "surge", label: "Surge", vib: 1.55, gap: 1.11 },
  { slug: "fury", label: "Fury", vib: 2.23, gap: 0.86 },
  { slug: "apex", label: "Apex", vib: 2.45, gap: 0.55 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const chrome_enginePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `chr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);