import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * KINETIC ART COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "kinetic_art_cat" as any, slug: "mobile_spin", label: "Mobile Spin", desc: "balanced rotation" },
  { category: "kinetic_art_cat" as any, slug: "wind_chime", label: "Wind Chime", desc: "tone cascade" },
  { category: "kinetic_art_cat" as any, slug: "pendulum_swing", label: "Pendulum Swing", desc: "gravity oscillation" },
  { category: "kinetic_art_cat" as any, slug: "gear_mesh", label: "Gear Mesh", desc: "interlocking motion" },
  { category: "kinetic_art_cat" as any, slug: "lever_pivot", label: "Lever Pivot", desc: "fulcrum action" },
  { category: "kinetic_art_cat" as any, slug: "spring_coil", label: "Spring Coil", desc: "elastic return" },
  { category: "kinetic_art_cat" as any, slug: "cam_lobe", label: "Cam Lobe", desc: "eccentric rotation" },
  { category: "kinetic_art_cat" as any, slug: "ratchet", label: "Ratchet", desc: "one-way click" },
  { category: "kinetic_art_cat" as any, slug: "escapement_tick", label: "Escapement Tick", desc: "time division" },
  { category: "kinetic_art_cat" as any, slug: "balance_tip", label: "Balance Tip", desc: "equilibrium shift" },
  { category: "kinetic_art_cat" as any, slug: "wave_machine", label: "Wave Machine", desc: "propagation display" },
  { category: "kinetic_art_cat" as any, slug: "newton_cradle", label: "Newton Cradle", desc: "momentum transfer" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [48, 28, 48, 17, 34, 13, 20, 5, 44, 30, 31, 5, 35, 12, 28, 7],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [13, 37, 17, 54, 13, 20, 28, 46, 31, 31, 19, 22, 16, 23, 27, 19, 40, 22, 22, 12, 23, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [7, 116, 56, 8, 109, 6, 98, 6, 51, 6, 70, 6, 104, 8, 113, 7, 23, 16, 19, 16, 21, 16, 21, 15, 39, 19, 22, 20, 32, 20, 31, 26],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [22, 36, 38, 34, 14, 45, 6, 43, 56, 41, 19, 7, 32, 22, 47, 40, 20, 27, 51, 29, 8, 22, 30, 47, 9, 28, 27, 11, 58, 42, 55, 20, 11, 36, 12, 21, 32, 27],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [8, 86, 48, 6, 113, 8, 52, 8, 87, 3, 100, 4, 110, 3, 28, 18, 30, 25, 31, 10, 16, 20, 12, 26, 39, 20, 26, 21, 24, 21],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [8, 96, 52, 5, 118, 8, 54, 3, 109, 8, 90, 6, 39, 14, 26, 14, 27, 29, 39, 22],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.74 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.48 },
  { slug: "steady", label: "Steady", vib: 1.47, gap: 1.14 },
  { slug: "surge", label: "Surge", vib: 1.88, gap: 0.87 },
  { slug: "fury", label: "Fury", vib: 2.06, gap: 0.52 },
  { slug: "apex", label: "Apex", vib: 2.4, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const kinetic_artPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `kin-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);