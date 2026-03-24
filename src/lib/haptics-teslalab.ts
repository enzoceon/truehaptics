import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TESLA LAB COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "tesla_lab_cat" as any, slug: "coil_charge", label: "Coil Charge", desc: "capacitor buildup" },
  { category: "tesla_lab_cat" as any, slug: "spark_gap", label: "Spark Gap", desc: "air ionization" },
  { category: "tesla_lab_cat" as any, slug: "wireless", label: "Wireless Power", desc: "resonant transfer" },
  { category: "tesla_lab_cat" as any, slug: "magnifying", label: "Magnifying Transmitter", desc: "amplified field" },
  { category: "tesla_lab_cat" as any, slug: "ball_lightning", label: "Ball Lightning", desc: "spherical plasma" },
  { category: "tesla_lab_cat" as any, slug: "corona_dis", label: "Corona Discharge", desc: "surface ionization" },
  { category: "tesla_lab_cat" as any, slug: "induction_coil", label: "Induction Coil", desc: "voltage multiplication" },
  { category: "tesla_lab_cat" as any, slug: "vacuum_tube", label: "Vacuum Tube", desc: "electron flow" },
  { category: "tesla_lab_cat" as any, slug: "x_ray_tube", label: "X-Ray Tube", desc: "penetrating emission" },
  { category: "tesla_lab_cat" as any, slug: "fluorescent_tube", label: "Fluorescent Tube", desc: "gas discharge" },
  { category: "tesla_lab_cat" as any, slug: "ac_motor", label: "AC Motor", desc: "rotating field" },
  { category: "tesla_lab_cat" as any, slug: "polyphase", label: "Polyphase", desc: "multi-phase system" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [4, 33, 7, 49, 21, 27, 14, 29, 31, 32, 35, 43, 26, 19, 27, 23, 74, 18, 21, 14, 46, 32, 97, 3, 108, 18, 103, 25, 93, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [6, 61, 40, 7, 95, 8, 65, 4, 108, 4, 89, 8, 13, 11, 33, 23, 22, 19, 34, 29, 11, 28],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [13, 44, 23, 46, 15, 26, 17, 54, 19, 32, 46, 39, 54, 24, 47, 23, 40, 15, 71, 24, 40, 24],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [18, 9, 36, 21, 17, 12, 16, 36, 29, 47, 38, 36, 48, 40, 45, 14, 13, 31, 26, 48, 5, 10, 35, 34, 8, 16, 14, 7, 5, 24, 41, 11, 52, 44, 43, 16],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.75 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.43 },
  { slug: "steady", label: "Steady", vib: 1.46, gap: 1.15 },
  { slug: "surge", label: "Surge", vib: 1.84, gap: 0.79 },
  { slug: "fury", label: "Fury", vib: 2.16, gap: 0.71 },
  { slug: "apex", label: "Apex", vib: 2.8, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const tesla_labPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `tes-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);