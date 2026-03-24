import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * HOLOGRAM GRID COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "hologram_grid_cat" as any, slug: "projection", label: "Projection", desc: "3D light display" },
  { category: "hologram_grid_cat" as any, slug: "interference_fringe", label: "Interference Fringe", desc: "pattern formation" },
  { category: "hologram_grid_cat" as any, slug: "laser_scan", label: "Laser Scan", desc: "coherent sweep" },
  { category: "hologram_grid_cat" as any, slug: "pixel_depth", label: "Pixel Depth", desc: "volumetric layer" },
  { category: "hologram_grid_cat" as any, slug: "refraction", label: "Refraction", desc: "angle shift" },
  { category: "hologram_grid_cat" as any, slug: "diffraction", label: "Diffraction", desc: "edge bending" },
  { category: "hologram_grid_cat" as any, slug: "phase_shift", label: "Phase Shift", desc: "wave timing change" },
  { category: "hologram_grid_cat" as any, slug: "amplitude_mod", label: "Amplitude Mod", desc: "brightness variation" },
  { category: "hologram_grid_cat" as any, slug: "holodeck", label: "Holodeck", desc: "immersive environment" },
  { category: "hologram_grid_cat" as any, slug: "beam_split", label: "Beam Split", desc: "path division" },
  { category: "hologram_grid_cat" as any, slug: "photonic", label: "Photonic Crystal", desc: "light trapping" },
  { category: "hologram_grid_cat" as any, slug: "waveguide", label: "Waveguide", desc: "directed light path" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 79, 74, 7, 95, 5, 117, 6, 101, 8, 75, 4, 97, 8, 78, 7, 39, 14, 29, 10, 32, 12, 29, 15, 34, 10, 30, 20, 17, 25],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [13, 35, 22, 52, 27, 28, 37, 18, 21, 30, 25, 34, 19, 40, 65, 29, 62, 8, 40, 3, 65, 17, 79, 3, 93, 24, 58, 25, 35, 5],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [53, 8, 52, 12, 34, 8, 22, 18, 45, 7, 45, 17, 21, 41, 8, 40, 33, 35, 47, 26, 23, 14, 21, 12, 45, 23, 42, 41, 29, 22, 37, 23],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [8, 93, 105, 7, 117, 5, 91, 4, 99, 5, 89, 3, 28, 27, 40, 17, 15, 25, 10, 19],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [4, 102, 89, 7, 46, 5, 57, 8, 109, 4, 33, 29, 38, 26, 11, 18, 38, 22, 36, 28, 19, 25, 32, 18],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [8, 116, 110, 3, 40, 3, 53, 5, 105, 4, 81, 3, 93, 6, 109, 5, 45, 3, 10, 26, 23, 16, 13, 12, 19, 23, 23, 19, 33, 21],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.45, gap: 1.97 },
  { slug: "murmur", label: "Murmur", vib: 0.84, gap: 1.71 },
  { slug: "steady", label: "Steady", vib: 1.26, gap: 1.4 },
  { slug: "surge", label: "Surge", vib: 1.71, gap: 0.98 },
  { slug: "fury", label: "Fury", vib: 1.91, gap: 0.97 },
  { slug: "apex", label: "Apex", vib: 2.38, gap: 0.45 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const hologram_gridPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `hol-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);