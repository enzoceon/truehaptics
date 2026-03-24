import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * COSMOS DRIFT COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "cosmos_drift_cat" as any, slug: "galaxy_spin", label: "Galaxy Spin", desc: "spiral arm rotation" },
  { category: "cosmos_drift_cat" as any, slug: "void_traverse", label: "Void Traverse", desc: "empty space crossing" },
  { category: "cosmos_drift_cat" as any, slug: "quasar", label: "Quasar", desc: "active galactic nucleus" },
  { category: "cosmos_drift_cat" as any, slug: "dark_energy", label: "Dark Energy", desc: "accelerating expansion" },
  { category: "cosmos_drift_cat" as any, slug: "gravitational_lens", label: "Gravitational Lens", desc: "light bending mass" },
  { category: "cosmos_drift_cat" as any, slug: "cosmic_string", label: "Cosmic String", desc: "spacetime defect" },
  { category: "cosmos_drift_cat" as any, slug: "redshift", label: "Redshift", desc: "receding wavelength stretch" },
  { category: "cosmos_drift_cat" as any, slug: "microwave_bg", label: "Microwave BG", desc: "remnant radiation" },
  { category: "cosmos_drift_cat" as any, slug: "great_attractor", label: "Great Attractor", desc: "mass concentration pull" },
  { category: "cosmos_drift_cat" as any, slug: "laniakea", label: "Laniakea", desc: "supercluster flow" },
  { category: "cosmos_drift_cat" as any, slug: "hubble_flow", label: "Hubble Flow", desc: "universal expansion" },
  { category: "cosmos_drift_cat" as any, slug: "cosmic_web", label: "Cosmic Web", desc: "large structure" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 60, 104, 7, 48, 7, 65, 5, 44, 6, 75, 4, 45, 6, 26, 29, 22, 17, 35, 14, 16, 23, 19, 22, 18, 18],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [14, 50, 11, 35, 14, 51, 25, 30, 15, 24, 54, 20, 35, 24, 65, 39, 25, 3, 81, 28],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [33, 17, 28, 19, 34, 6, 41, 23, 46, 13, 28, 18, 10, 9, 22, 19],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [36, 25, 15, 25, 31, 29, 18, 30, 50, 8, 49, 25, 23, 15, 42, 7, 18, 5],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [48, 23, 32, 9, 38, 25, 11, 12, 22, 11, 16, 15, 45, 9, 47, 16, 25, 12],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [53, 19, 10, 40, 44, 35, 55, 31, 25, 17, 8, 14, 37, 10, 22, 4, 35, 33, 8, 20, 6, 34, 15, 24],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.89 },
  { slug: "murmur", label: "Murmur", vib: 0.97, gap: 1.61 },
  { slug: "steady", label: "Steady", vib: 1.39, gap: 1.27 },
  { slug: "surge", label: "Surge", vib: 1.67, gap: 1.06 },
  { slug: "fury", label: "Fury", vib: 1.98, gap: 0.81 },
  { slug: "apex", label: "Apex", vib: 2.36, gap: 0.55 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const cosmos_driftPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cos-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);