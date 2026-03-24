import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MERIDIAN FLOW COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "meridian_flow_cat" as any, slug: "qi_pulse", label: "Qi Pulse", desc: "life energy wave" },
  { category: "meridian_flow_cat" as any, slug: "acupuncture", label: "Acupuncture", desc: "needle point activation" },
  { category: "meridian_flow_cat" as any, slug: "chakra_spin", label: "Chakra Spin", desc: "energy center rotation" },
  { category: "meridian_flow_cat" as any, slug: "kundalini", label: "Kundalini", desc: "serpent energy rise" },
  { category: "meridian_flow_cat" as any, slug: "prana", label: "Prana", desc: "breath energy flow" },
  { category: "meridian_flow_cat" as any, slug: "reiki", label: "Reiki", desc: "healing hand warmth" },
  { category: "meridian_flow_cat" as any, slug: "tai_chi", label: "Tai Chi", desc: "flowing martial form" },
  { category: "meridian_flow_cat" as any, slug: "qigong", label: "Qigong", desc: "cultivated energy" },
  { category: "meridian_flow_cat" as any, slug: "shiatsu", label: "Shiatsu", desc: "pressure point therapy" },
  { category: "meridian_flow_cat" as any, slug: "reflexology", label: "Reflexology", desc: "foot map activation" },
  { category: "meridian_flow_cat" as any, slug: "moxibustion", label: "Moxibustion", desc: "herbal heat therapy" },
  { category: "meridian_flow_cat" as any, slug: "cupping", label: "Cupping", desc: "vacuum suction pull" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [6, 87, 45, 7, 106, 3, 81, 6, 54, 3, 101, 8, 99, 3, 73, 4, 16, 15, 33, 22, 26, 29, 35, 27, 32, 30],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [49, 46, 35, 24, 9, 39, 39, 5, 28, 47, 51, 22, 46, 29, 17, 25, 56, 11, 19, 31, 13, 46, 45, 26, 25, 4, 25, 22, 57, 13, 49, 40, 49, 28, 55, 8, 30, 34, 51, 38],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [45, 5, 34, 18, 33, 37, 12, 11, 20, 33, 56, 16, 22, 42, 46, 36, 54, 11, 39, 23, 49, 12, 40, 14, 16, 20, 60, 40, 24, 32, 38, 44, 56, 14, 5, 5, 51, 4],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [7, 51, 12, 31, 20, 29, 18, 26, 22, 23, 38, 22, 39, 42, 34, 25, 54, 3, 46, 37, 85, 3, 36, 3],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [12, 32, 14, 50, 15, 34, 25, 37, 25, 37, 38, 7, 37, 21, 61, 12, 71, 11, 37, 39, 37, 36, 83, 3, 49, 12, 95, 3],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [5, 47, 8, 30, 10, 41, 36, 45, 40, 44, 50, 40, 17, 40, 70, 6, 43, 29, 40, 3, 72, 3, 64, 14, 81, 3, 59, 3, 116, 16, 73, 5],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [13, 40, 12, 9, 32, 34, 59, 19, 46, 39, 10, 50, 27, 23, 22, 37, 41, 11, 9, 11, 36, 16, 40, 33],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.48, gap: 2.0 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.73 },
  { slug: "steady", label: "Steady", vib: 1.19, gap: 1.37 },
  { slug: "surge", label: "Surge", vib: 1.69, gap: 1.23 },
  { slug: "fury", label: "Fury", vib: 1.96, gap: 0.94 },
  { slug: "apex", label: "Apex", vib: 2.69, gap: 0.69 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const meridian_flowPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mer-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);