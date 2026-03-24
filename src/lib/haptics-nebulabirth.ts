import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * NEBULA BIRTH COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "nebula_birth_cat" as any, slug: "gas_cloud", label: "Gas Cloud", desc: "molecular accumulation" },
  { category: "nebula_birth_cat" as any, slug: "stellar_nursery", label: "Stellar Nursery", desc: "star formation zone" },
  { category: "nebula_birth_cat" as any, slug: "protostar", label: "Protostar", desc: "early star ignition" },
  { category: "nebula_birth_cat" as any, slug: "accretion", label: "Accretion Disk", desc: "material spiral inward" },
  { category: "nebula_birth_cat" as any, slug: "t_tauri", label: "T Tauri", desc: "young star flare" },
  { category: "nebula_birth_cat" as any, slug: "bipolar_jet", label: "Bipolar Jet", desc: "polar matter stream" },
  { category: "nebula_birth_cat" as any, slug: "bok_globule", label: "Bok Globule", desc: "dark dense cloud" },
  { category: "nebula_birth_cat" as any, slug: "herbig_haro", label: "Herbig-Haro", desc: "shock wave object" },
  { category: "nebula_birth_cat" as any, slug: "emission", label: "Emission", desc: "ionized gas glow" },
  { category: "nebula_birth_cat" as any, slug: "reflection", label: "Reflection", desc: "scattered starlight" },
  { category: "nebula_birth_cat" as any, slug: "planetary", label: "Planetary", desc: "dying star shell" },
  { category: "nebula_birth_cat" as any, slug: "supernova_remnant", label: "Supernova Remnant", desc: "explosion aftermath" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [14, 44, 20, 46, 23, 52, 24, 24, 23, 22, 31, 19, 35, 31, 51, 3, 27, 26, 86, 7, 93, 3],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [29, 31, 48, 20, 25, 7, 10, 39, 39, 13, 23, 25, 7, 34, 17, 27, 35, 40, 41, 38, 5, 30, 45, 4, 14, 5, 38, 9, 43, 8],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [32, 10, 14, 29, 15, 35, 6, 9, 17, 16, 8, 34, 43, 41, 21, 23, 40, 40, 51, 22, 27, 15, 50, 41, 7, 45, 50, 36, 11, 20, 25, 22, 17, 28],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [42, 29, 43, 26, 47, 11, 11, 22, 21, 29, 13, 17, 27, 23, 27, 5],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [6, 99, 76, 7, 95, 5, 58, 4, 56, 6, 18, 21, 23, 12, 12, 10, 33, 23, 15, 12, 23, 22, 32, 25],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [9, 33, 18, 54, 27, 46, 18, 42, 39, 37, 41, 33, 55, 28, 35, 8, 48, 17, 65, 31],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.45, gap: 1.74 },
  { slug: "murmur", label: "Murmur", vib: 0.86, gap: 1.47 },
  { slug: "steady", label: "Steady", vib: 1.34, gap: 1.24 },
  { slug: "surge", label: "Surge", vib: 1.71, gap: 0.8 },
  { slug: "fury", label: "Fury", vib: 2.13, gap: 0.44 },
  { slug: "apex", label: "Apex", vib: 2.48, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const nebula_birthPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `neb-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);