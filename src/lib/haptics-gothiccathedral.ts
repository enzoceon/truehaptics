import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * GOTHIC CATHEDRAL COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "gothic_cathedral_cat" as any, slug: "pipe_organ", label: "Pipe Organ", desc: "massive chord swell" },
  { category: "gothic_cathedral_cat" as any, slug: "gargoyle", label: "Gargoyle", desc: "stone guardian watch" },
  { category: "gothic_cathedral_cat" as any, slug: "rose_window", label: "Rose Window", desc: "light through glass" },
  { category: "gothic_cathedral_cat" as any, slug: "flying_buttress", label: "Flying Buttress", desc: "structural support" },
  { category: "gothic_cathedral_cat" as any, slug: "crypt", label: "Crypt", desc: "underground chamber echo" },
  { category: "gothic_cathedral_cat" as any, slug: "choir_loft", label: "Choir Loft", desc: "angelic voice rise" },
  { category: "gothic_cathedral_cat" as any, slug: "bell_tower", label: "Bell Tower", desc: "bronze toll cycle" },
  { category: "gothic_cathedral_cat" as any, slug: "stone_vault", label: "Stone Vault", desc: "ceiling arch resonance" },
  { category: "gothic_cathedral_cat" as any, slug: "incense", label: "Incense", desc: "smoke spiral drift" },
  { category: "gothic_cathedral_cat" as any, slug: "holy_water", label: "Holy Water", desc: "consecrated splash" },
  { category: "gothic_cathedral_cat" as any, slug: "confession", label: "Confessional", desc: "whispered secret" },
  { category: "gothic_cathedral_cat" as any, slug: "requiem", label: "Requiem", desc: "funeral mass solemnity" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [7, 100, 96, 7, 81, 3, 93, 5, 51, 8, 32, 21, 29, 29, 17, 27, 34, 25, 38, 15, 25, 25, 17, 25, 16, 10],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [8, 107, 120, 4, 72, 7, 120, 5, 97, 3, 61, 4, 12, 28, 24, 30, 30, 25, 39, 22, 26, 24, 31, 16, 36, 29],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [3, 85, 96, 5, 118, 3, 86, 4, 58, 6, 43, 8, 25, 26, 32, 24, 10, 10, 34, 17, 31, 29, 18, 28, 38, 22],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [7, 114, 65, 7, 75, 8, 66, 7, 58, 3, 117, 7, 39, 27, 19, 23, 30, 23, 22, 15, 24, 28, 23, 17, 30, 29],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [12, 52, 12, 35, 11, 30, 33, 39, 31, 44, 33, 34, 38, 20, 52, 7, 19, 41, 29, 7, 91, 27, 46, 27, 51, 3, 74, 3, 43, 3, 132, 3],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.59, gap: 1.83 },
  { slug: "murmur", label: "Murmur", vib: 1.01, gap: 1.53 },
  { slug: "steady", label: "Steady", vib: 1.3, gap: 1.24 },
  { slug: "surge", label: "Surge", vib: 1.89, gap: 0.87 },
  { slug: "fury", label: "Fury", vib: 2.13, gap: 0.74 },
  { slug: "apex", label: "Apex", vib: 2.53, gap: 0.44 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const gothic_cathedralPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `got-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);