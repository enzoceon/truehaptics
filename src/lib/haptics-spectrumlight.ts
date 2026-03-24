import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SPECTRUM LIGHT COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "spectrum_light_cat" as any, slug: "infrared", label: "Infrared", desc: "heat radiation" },
  { category: "spectrum_light_cat" as any, slug: "ultraviolet", label: "Ultraviolet", desc: "invisible energy" },
  { category: "spectrum_light_cat" as any, slug: "visible", label: "Visible Light", desc: "rainbow spectrum" },
  { category: "spectrum_light_cat" as any, slug: "xray", label: "X-Ray", desc: "penetrating beam" },
  { category: "spectrum_light_cat" as any, slug: "gamma", label: "Gamma Ray", desc: "nuclear radiation" },
  { category: "spectrum_light_cat" as any, slug: "microwave_sp", label: "Microwave", desc: "wavelength heat" },
  { category: "spectrum_light_cat" as any, slug: "radio_wave", label: "Radio Wave", desc: "long wavelength" },
  { category: "spectrum_light_cat" as any, slug: "fluorescent", label: "Fluorescent", desc: "UV absorption glow" },
  { category: "spectrum_light_cat" as any, slug: "phosphor", label: "Phosphorescent", desc: "delayed emission" },
  { category: "spectrum_light_cat" as any, slug: "laser_beam", label: "Laser Beam", desc: "amplified coherent" },
  { category: "spectrum_light_cat" as any, slug: "led_spectrum", label: "LED Spectrum", desc: "solid state emission" },
  { category: "spectrum_light_cat" as any, slug: "fiber_optic", label: "Fiber Optic", desc: "total internal reflection" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [13, 42, 7, 53, 17, 39, 15, 37, 43, 40, 19, 12, 17, 34, 69, 6, 47, 15, 26, 9, 55, 8, 49, 23, 106, 4, 118, 3, 68, 4],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [5, 57, 19, 41, 22, 34, 21, 34, 43, 17, 25, 40, 57, 30, 23, 3, 44, 23, 33, 7, 60, 3, 62, 28, 48, 3, 44, 6, 102, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [27, 6, 41, 27, 25, 8, 20, 16, 25, 18, 35, 19, 21, 14, 48, 6, 11, 21],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39, 51, 36],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [6, 31, 12, 40, 16, 23, 19, 19, 23, 25, 15, 31, 22, 10, 57, 29, 42, 11, 33, 8, 88, 5, 32, 3, 41, 33, 102, 12],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [3, 59, 14, 29, 25, 27, 14, 45, 38, 47, 40, 17, 61, 3, 47, 19, 70, 12, 36, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [5, 75, 62, 5, 81, 7, 71, 7, 100, 4, 13, 28, 20, 23, 27, 13, 26, 17, 17, 24, 16, 16, 17, 26],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.73 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.44 },
  { slug: "steady", label: "Steady", vib: 1.32, gap: 1.16 },
  { slug: "surge", label: "Surge", vib: 1.62, gap: 0.77 },
  { slug: "fury", label: "Fury", vib: 2.19, gap: 0.51 },
  { slug: "apex", label: "Apex", vib: 2.47, gap: 0.33 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const spectrum_lightPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `spe-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);