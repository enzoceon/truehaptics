import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CELESTIAL COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Sacred, spiritual, and cosmic ritual patterns.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "ritual", slug: "incense", label: "Incense", desc: "smoke spiral rising from sacred flame" },
  { category: "ritual", slug: "chant", label: "Chant", desc: "deep resonant chanting vibration" },
  { category: "solar", slug: "sunrise", label: "Sunrise", desc: "first golden rays breaking horizon" },
  { category: "solar", slug: "corona-sol", label: "Corona Sol", desc: "blazing solar corona eruption" },
  { category: "lunar", slug: "crescent", label: "Crescent", desc: "thin crescent moon glow" },
  { category: "lunar", slug: "full-moon", label: "Full Moon", desc: "bright full moonlit night" },
  { category: "zen", slug: "garden", label: "Garden", desc: "raked zen garden tranquility" },
  { category: "zen", slug: "koan", label: "Koan", desc: "sudden enlightenment flash" },
  { category: "gothic", slug: "cathedral", label: "Cathedral", desc: "vaulted stone cathedral echo" },
  { category: "gothic", slug: "gargoyle", label: "Gargoyle", desc: "stone guardian awakening" },
  { category: "viking", slug: "longship", label: "Longship", desc: "oars cutting through frozen sea" },
  { category: "viking", slug: "rune", label: "Rune", desc: "ancient rune stone activation" },
];

const motifs: Motif[] = [
  {
    slug: "cel-ascend",
    label: "Ascend",
    desc: "rising through celestial layers toward light",
    pattern: [3, 40, 5, 35, 8, 30, 12, 25, 18, 20, 25, 15, 35, 10, 48, 8, 65, 5],
  },
  {
    slug: "cel-mantra",
    label: "Mantra",
    desc: "repeating sacred vibration pattern",
    pattern: [20, 30, 20, 30, 20, 30, 25, 25, 25, 25, 30, 20, 30, 20, 35, 15, 35, 15],
  },
  {
    slug: "cel-radiance",
    label: "Radiance",
    desc: "light expanding outward in golden waves",
    pattern: [5, 60, 8, 50, 12, 40, 18, 30, 25, 22, 35, 15, 48, 10, 35, 15, 25, 22],
  },
  {
    slug: "cel-invocation",
    label: "Invocation",
    desc: "calling forth ancient spiritual energy",
    pattern: [10, 80, 15, 60, 20, 50, 30, 40, 45, 30, 60, 20, 45, 30, 30, 40, 20, 50],
  },
  {
    slug: "cel-halo",
    label: "Halo",
    desc: "luminous ring forming around sacred object",
    pattern: [3, 50, 5, 45, 8, 40, 12, 35, 16, 30, 12, 35, 8, 40, 5, 45, 3, 50],
  },
  {
    slug: "cel-vesper",
    label: "Vesper",
    desc: "evening prayer bell resonance",
    pattern: [40, 80, 30, 70, 25, 60, 20, 50, 40, 80, 30, 70, 25, 60, 20, 100],
  },
  {
    slug: "cel-transcend",
    label: "Transcend",
    desc: "breaking through dimensional barrier",
    pattern: [5, 20, 8, 18, 12, 15, 18, 12, 28, 8, 40, 5, 60, 3, 90, 3, 120, 5, 80, 8, 50, 12],
  },
];

const grades: Grade[] = [
  { slug: "prayer", label: "Prayer", vib: 0.5, gap: 1.9 },
  { slug: "hymn", label: "Hymn", vib: 0.72, gap: 1.45 },
  { slug: "psalm", label: "Psalm", vib: 1.0, gap: 1.0 },
  { slug: "gospel", label: "Gospel", vib: 1.32, gap: 0.75 },
  { slug: "anthem", label: "Anthem", vib: 1.75, gap: 0.55 },
  { slug: "divine", label: "Divine", vib: 2.3, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const celestialPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cst-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
