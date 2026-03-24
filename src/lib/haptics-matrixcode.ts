import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MATRIX CODE COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "matrix_code_cat" as any, slug: "green_rain", label: "Green Rain", desc: "cascading characters" },
  { category: "matrix_code_cat" as any, slug: "agent_fight", label: "Agent Fight", desc: "superhuman combat" },
  { category: "matrix_code_cat" as any, slug: "red_pill", label: "Red Pill", desc: "reality choice" },
  { category: "matrix_code_cat" as any, slug: "bullet_time", label: "Bullet Time", desc: "time dilation" },
  { category: "matrix_code_cat" as any, slug: "phone_ring", label: "Phone Ring", desc: "exit signal" },
  { category: "matrix_code_cat" as any, slug: "construct", label: "Construct", desc: "white void load" },
  { category: "matrix_code_cat" as any, slug: "deja_vu", label: "Deja Vu", desc: "glitch detection" },
  { category: "matrix_code_cat" as any, slug: "sentinel", label: "Sentinel", desc: "machine hunter" },
  { category: "matrix_code_cat" as any, slug: "jack_in", label: "Jack In", desc: "neural connection" },
  { category: "matrix_code_cat" as any, slug: "kung_fu", label: "Kung Fu Upload", desc: "instant skill" },
  { category: "matrix_code_cat" as any, slug: "oracle_speak", label: "Oracle", desc: "prophecy delivery" },
  { category: "matrix_code_cat" as any, slug: "nebuchadnezzar", label: "Nebuchadnezzar", desc: "ship hum" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 34, 17, 28, 28, 32, 27, 24, 11, 44, 39, 34, 60, 27, 60, 31, 44, 3, 35, 6, 59, 9, 53, 11, 34, 12, 65, 14, 76, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [3, 117, 68, 4, 56, 3, 81, 8, 110, 4, 115, 6, 98, 4, 120, 4, 13, 25, 13, 24, 13, 15, 22, 27, 29, 29, 23, 19, 12, 10],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [57, 9, 26, 31, 34, 29, 18, 50, 53, 7, 9, 28, 6, 9, 60, 13, 13, 39, 29, 35, 20, 12, 31, 25, 22, 22, 35, 39, 21, 50, 40, 32, 38, 23, 17, 49],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [13, 43, 8, 42, 14, 47, 24, 49, 29, 35, 48, 35, 47, 22, 36, 41, 75, 22, 49, 6, 64, 32, 50, 3, 90, 3, 64, 8, 83, 3, 65, 3],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [17, 26, 24, 27, 28, 25, 45, 19, 44, 26, 33, 12, 31, 12, 29, 18, 42, 6, 49, 28, 10, 7, 37, 27, 26, 25, 19, 27],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [4, 54, 21, 43, 13, 24, 22, 28, 26, 44, 46, 20, 39, 34, 49, 35, 22, 3, 31, 23],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.55, gap: 1.75 },
  { slug: "murmur", label: "Murmur", vib: 0.97, gap: 1.45 },
  { slug: "steady", label: "Steady", vib: 1.33, gap: 1.13 },
  { slug: "surge", label: "Surge", vib: 1.6, gap: 0.95 },
  { slug: "fury", label: "Fury", vib: 2.06, gap: 0.58 },
  { slug: "apex", label: "Apex", vib: 2.32, gap: 0.37 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const matrix_codePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mat-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);