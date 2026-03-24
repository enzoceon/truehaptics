import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * DREAM LOGIC COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "dream_logic_cat" as any, slug: "falling_dream", label: "Falling Dream", desc: "plunge sensation" },
  { category: "dream_logic_cat" as any, slug: "flying_dream", label: "Flying Dream", desc: "weightless soar" },
  { category: "dream_logic_cat" as any, slug: "chase_dream", label: "Chase Dream", desc: "pursuit anxiety" },
  { category: "dream_logic_cat" as any, slug: "teeth_fall", label: "Teeth Falling", desc: "loss anxiety" },
  { category: "dream_logic_cat" as any, slug: "underwater_dream", label: "Underwater Dream", desc: "submerged breathing" },
  { category: "dream_logic_cat" as any, slug: "slow_motion", label: "Slow Motion", desc: "time distortion" },
  { category: "dream_logic_cat" as any, slug: "shape_shift", label: "Shape Shift", desc: "identity change" },
  { category: "dream_logic_cat" as any, slug: "teleport", label: "Teleport", desc: "instant location shift" },
  { category: "dream_logic_cat" as any, slug: "recurring", label: "Recurring", desc: "repeated scenario" },
  { category: "dream_logic_cat" as any, slug: "lucid_moment", label: "Lucid Moment", desc: "awareness spark" },
  { category: "dream_logic_cat" as any, slug: "sleep_paralysis", label: "Sleep Paralysis", desc: "frozen awareness" },
  { category: "dream_logic_cat" as any, slug: "false_wake", label: "False Awakening", desc: "nested reality" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 45, 15, 42, 20, 42, 27, 48, 35, 22, 27, 20, 51, 10, 25, 23, 51, 21, 43, 10, 61, 32, 62, 6, 75, 3, 109, 3, 95, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [3, 55, 17, 53, 19, 25, 18, 46, 22, 25, 38, 36, 38, 17, 65, 39, 70, 11, 86, 35, 51, 3, 87, 15],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [12, 57, 8, 55, 19, 47, 18, 32, 15, 23, 38, 24, 31, 23, 29, 7, 65, 16, 41, 14, 53, 3, 71, 33, 39, 3, 91, 3, 36, 3, 38, 4],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [19, 27, 33, 19, 29, 20, 49, 12, 49, 11, 37, 24, 48, 25, 31, 5, 43, 9],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [50, 8, 46, 25, 15, 18, 50, 11, 49, 5, 31, 19, 30, 16, 47, 26, 19, 14, 50, 8, 27, 14, 16, 14],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [7, 39, 18, 37, 14, 31, 14, 47, 32, 19, 36, 20, 57, 21, 44, 16, 60, 3, 72, 23, 43, 27, 71, 3, 78, 15, 43, 14, 106, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.89 },
  { slug: "murmur", label: "Murmur", vib: 1.02, gap: 1.64 },
  { slug: "steady", label: "Steady", vib: 1.43, gap: 1.35 },
  { slug: "surge", label: "Surge", vib: 1.79, gap: 1.03 },
  { slug: "fury", label: "Fury", vib: 2.19, gap: 0.62 },
  { slug: "apex", label: "Apex", vib: 2.79, gap: 0.52 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const dream_logicPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `dre-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);