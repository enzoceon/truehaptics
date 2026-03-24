import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CELESTIAL CHOIR COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "celestial_choir_cat" as any, slug: "soprano", label: "Soprano", desc: "highest voice soar" },
  { category: "celestial_choir_cat" as any, slug: "alto", label: "Alto", desc: "middle warm tone" },
  { category: "celestial_choir_cat" as any, slug: "tenor", label: "Tenor", desc: "bright male voice" },
  { category: "celestial_choir_cat" as any, slug: "bass_voice", label: "Bass", desc: "deep foundation voice" },
  { category: "celestial_choir_cat" as any, slug: "unison", label: "Unison", desc: "voices as one" },
  { category: "celestial_choir_cat" as any, slug: "harmony", label: "Harmony", desc: "chord blend" },
  { category: "celestial_choir_cat" as any, slug: "crescendo", label: "Crescendo", desc: "building volume" },
  { category: "celestial_choir_cat" as any, slug: "diminuendo", label: "Diminuendo", desc: "fading away" },
  { category: "celestial_choir_cat" as any, slug: "fortissimo", label: "Fortissimo", desc: "maximum power" },
  { category: "celestial_choir_cat" as any, slug: "pianissimo", label: "Pianissimo", desc: "barely audible" },
  { category: "celestial_choir_cat" as any, slug: "vibrato", label: "Vibrato", desc: "pitch oscillation" },
  { category: "celestial_choir_cat" as any, slug: "falsetto", label: "Falsetto", desc: "head voice break" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [6, 73, 104, 8, 87, 6, 111, 3, 67, 5, 120, 6, 78, 3, 83, 3, 15, 19, 13, 11, 21, 30, 27, 17, 33, 29, 25, 28, 38, 25, 33, 29],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [15, 45, 15, 38, 21, 49, 27, 43, 43, 34, 39, 27, 47, 30, 27, 23, 52, 17, 69, 26, 44, 3, 69, 10, 48, 29, 65, 3],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [6, 49, 12, 46, 8, 40, 34, 33, 22, 40, 45, 42, 42, 22, 58, 22, 41, 34, 68, 4],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [38, 12, 32, 16, 33, 15, 23, 11, 44, 11, 45, 8, 49, 22, 39, 9, 12, 9],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [18, 27, 15, 7, 18, 13, 35, 14, 10, 11, 20, 24, 15, 7, 46, 20, 21, 24, 17, 13, 31, 22],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [3, 79, 106, 6, 113, 8, 108, 6, 99, 4, 92, 3, 48, 4, 13, 18, 16, 20, 36, 21, 26, 24],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.49, gap: 1.81 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.54 },
  { slug: "steady", label: "Steady", vib: 1.35, gap: 1.18 },
  { slug: "surge", label: "Surge", vib: 1.67, gap: 1.03 },
  { slug: "fury", label: "Fury", vib: 2.01, gap: 0.57 },
  { slug: "apex", label: "Apex", vib: 2.44, gap: 0.36 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const celestial_choirPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cel-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);