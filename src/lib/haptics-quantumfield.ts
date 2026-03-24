import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * QUANTUM FIELD COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "quantum_field_cat" as any, slug: "superposition", label: "Superposition", desc: "dual state existence" },
  { category: "quantum_field_cat" as any, slug: "entanglement", label: "Entanglement", desc: "linked particle pair" },
  { category: "quantum_field_cat" as any, slug: "tunneling", label: "Tunneling", desc: "barrier penetration" },
  { category: "quantum_field_cat" as any, slug: "decoherence", label: "Decoherence", desc: "quantum state collapse" },
  { category: "quantum_field_cat" as any, slug: "spin", label: "Spin Flip", desc: "angular momentum change" },
  { category: "quantum_field_cat" as any, slug: "interference", label: "Interference", desc: "wave pattern overlay" },
  { category: "quantum_field_cat" as any, slug: "uncertainty", label: "Uncertainty", desc: "position-momentum trade" },
  { category: "quantum_field_cat" as any, slug: "wave_func", label: "Wave Function", desc: "probability spread" },
  { category: "quantum_field_cat" as any, slug: "bose_einstein", label: "Bose-Einstein", desc: "ultra-cold condensate" },
  { category: "quantum_field_cat" as any, slug: "fermion", label: "Fermion", desc: "half-spin particle" },
  { category: "quantum_field_cat" as any, slug: "boson", label: "Boson", desc: "force carrier pulse" },
  { category: "quantum_field_cat" as any, slug: "zero_point", label: "Zero Point", desc: "vacuum energy" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [8, 30, 16, 47, 28, 28, 34, 32, 29, 37, 26, 21, 27, 15, 39, 39, 77, 29, 30, 9, 71, 16, 32, 10, 59, 3, 32, 3, 42, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [9, 56, 13, 34, 18, 30, 18, 42, 27, 25, 32, 38, 28, 28, 29, 39, 51, 21, 55, 12, 76, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [27, 25, 55, 29, 15, 6, 15, 32, 57, 4, 12, 16, 26, 3, 27, 30, 50, 4, 54, 3, 45, 24, 18, 22, 37, 46, 8, 30, 43, 12, 57, 14, 30, 32, 20, 30, 13, 45, 55, 41],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [21, 24, 12, 21, 44, 7, 48, 9, 44, 24, 34, 30, 20, 14, 32, 30, 50, 21],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [11, 48, 14, 35, 19, 38, 19, 44, 35, 50, 39, 32, 32, 41, 67, 4, 44, 29, 42, 20, 40, 40, 57, 13, 48, 3, 29, 7, 91, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [16, 29, 34, 18, 44, 15, 46, 21, 33, 14, 33, 24, 13, 23, 48, 12, 35, 6, 13, 19, 31, 5, 14, 8, 42, 22],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.54, gap: 1.97 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.71 },
  { slug: "steady", label: "Steady", vib: 1.39, gap: 1.32 },
  { slug: "surge", label: "Surge", vib: 1.72, gap: 1.09 },
  { slug: "fury", label: "Fury", vib: 1.95, gap: 0.78 },
  { slug: "apex", label: "Apex", vib: 2.79, gap: 0.48 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const quantum_fieldPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `qua-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);