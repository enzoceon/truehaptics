import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TRIBAL DRUM COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "tribal_drum_cat" as any, slug: "djembe", label: "Djembe", desc: "West African hand drum" },
  { category: "tribal_drum_cat" as any, slug: "taiko", label: "Taiko", desc: "Japanese thunder drum" },
  { category: "tribal_drum_cat" as any, slug: "bodhr_n", label: "Bodhran", desc: "Irish frame drum" },
  { category: "tribal_drum_cat" as any, slug: "tabla", label: "Tabla", desc: "Indian finger drum" },
  { category: "tribal_drum_cat" as any, slug: "conga", label: "Conga", desc: "Cuban barrel drum" },
  { category: "tribal_drum_cat" as any, slug: "bongo", label: "Bongo", desc: "paired hand drums" },
  { category: "tribal_drum_cat" as any, slug: "dundun", label: "Dundun", desc: "talking bass drum" },
  { category: "tribal_drum_cat" as any, slug: "cajon", label: "Cajon", desc: "box percussion" },
  { category: "tribal_drum_cat" as any, slug: "darbuka", label: "Darbuka", desc: "goblet drum strike" },
  { category: "tribal_drum_cat" as any, slug: "pandeiro", label: "Pandeiro", desc: "Brazilian tambourine" },
  { category: "tribal_drum_cat" as any, slug: "surdo", label: "Surdo", desc: "deep samba bass" },
  { category: "tribal_drum_cat" as any, slug: "repinique", label: "Repinique", desc: "sharp leader drum" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [14, 32, 18, 39, 19, 51, 25, 41, 44, 13, 30, 29, 54, 19, 28, 16, 32, 11, 48, 37, 44, 16],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [56, 49, 6, 20, 53, 20, 56, 47, 45, 11, 55, 49, 27, 7, 46, 34, 15, 20, 40, 11, 12, 45, 51, 44, 56, 14, 36, 8, 16, 27],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [12, 59, 12, 48, 24, 26, 17, 23, 34, 43, 52, 36, 43, 40, 32, 15, 53, 3, 38, 21, 73, 12, 65, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [47, 25, 37, 29, 60, 24, 7, 33, 47, 32, 31, 4, 38, 21, 30, 30, 9, 15, 34, 35, 52, 13, 25, 37, 40, 34, 39, 43, 10, 19, 48, 12, 14, 24, 58, 20, 46, 24],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [39, 30, 27, 6, 47, 30, 26, 12, 31, 26, 28, 21, 19, 22, 30, 13, 35, 22, 11, 9],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [13, 32, 17, 47, 19, 49, 15, 23, 23, 26, 19, 26, 56, 14, 35, 17, 56, 3, 22, 4, 90, 3, 81, 20, 106, 32, 62, 3, 75, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [7, 116, 58, 8, 106, 4, 41, 8, 52, 6, 62, 3, 24, 21, 28, 23, 20, 10, 40, 12],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.49, gap: 1.77 },
  { slug: "murmur", label: "Murmur", vib: 0.86, gap: 1.48 },
  { slug: "steady", label: "Steady", vib: 1.38, gap: 1.18 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 0.93 },
  { slug: "fury", label: "Fury", vib: 2.15, gap: 0.55 },
  { slug: "apex", label: "Apex", vib: 2.66, gap: 0.36 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const tribal_drumPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `tri-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);