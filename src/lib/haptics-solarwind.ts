import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SOLAR WIND COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "solar_wind" as any, slug: "corona", label: "Corona", desc: "solar atmosphere halo" },
  { category: "solar_wind" as any, slug: "prominence", label: "Prominence", desc: "magnetic arc eruption" },
  { category: "solar_wind" as any, slug: "sunspot", label: "Sunspot", desc: "magnetic storm center" },
  { category: "solar_wind" as any, slug: "heliosphere", label: "Heliosphere", desc: "solar wind boundary" },
  { category: "solar_wind" as any, slug: "photon", label: "Photon", desc: "light particle stream" },
  { category: "solar_wind" as any, slug: "chromosphere", label: "Chromosphere", desc: "solar color layer" },
  { category: "solar_wind" as any, slug: "radiation", label: "Radiation Belt", desc: "trapped particle zone" },
  { category: "solar_wind" as any, slug: "magnetosphere", label: "Magnetosphere", desc: "magnetic field shield" },
  { category: "solar_wind" as any, slug: "auroral", label: "Auroral", desc: "polar light display" },
  { category: "solar_wind" as any, slug: "plasma_jet", label: "Plasma Jet", desc: "ionized gas stream" },
  { category: "solar_wind" as any, slug: "solar_max", label: "Solar Maximum", desc: "peak activity cycle" },
  { category: "solar_wind" as any, slug: "eclipse_path", label: "Eclipse Path", desc: "shadow alignment" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [13, 38, 50, 37, 24, 35, 17, 48, 53, 30, 15, 12, 56, 45, 11, 34, 46, 17, 18, 35, 40, 35, 14, 33, 18, 4, 9, 30, 9, 11, 36, 46, 15, 11],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [11, 59, 18, 30, 15, 46, 24, 41, 36, 31, 31, 35, 27, 9, 40, 13, 30, 38, 33, 3, 81, 3, 92, 3, 69, 10, 107, 3, 80, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [33, 11, 39, 23, 24, 25, 46, 10, 24, 9, 20, 13, 47, 30, 37, 23, 43, 22, 35, 23, 37, 29, 10, 19, 43, 14, 12, 25],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [3, 30, 10, 45, 27, 46, 19, 53, 22, 28, 43, 37, 30, 3, 46, 3, 28, 21, 72, 25],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [30, 29, 17, 25, 13, 7, 22, 9, 23, 23, 16, 9, 25, 13, 30, 11, 18, 23, 50, 18, 12, 7],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [29, 35, 5, 50, 22, 43, 44, 12, 58, 10, 13, 8, 11, 27, 39, 35, 34, 39, 48, 24, 34, 28, 47, 22, 55, 21],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [4, 68, 98, 6, 68, 7, 79, 3, 65, 3, 22, 13, 20, 22, 11, 21, 27, 29, 15, 16],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.79 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.52 },
  { slug: "steady", label: "Steady", vib: 1.31, gap: 1.18 },
  { slug: "surge", label: "Surge", vib: 1.88, gap: 0.93 },
  { slug: "fury", label: "Fury", vib: 2.33, gap: 0.47 },
  { slug: "apex", label: "Apex", vib: 2.4, gap: 0.51 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const solar_windPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sol-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);