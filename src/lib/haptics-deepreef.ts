import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * DEEP REEF COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "deep_reef" as any, slug: "coral_pulse", label: "Coral Pulse", desc: "living reef heartbeat" },
  { category: "deep_reef" as any, slug: "anemone", label: "Anemone", desc: "tentacle wave" },
  { category: "deep_reef" as any, slug: "reef_shark", label: "Reef Shark", desc: "predator glide past" },
  { category: "deep_reef" as any, slug: "nautilus", label: "Nautilus", desc: "spiral shell drift" },
  { category: "deep_reef" as any, slug: "mantis_shrimp", label: "Mantis Shrimp", desc: "cavitation punch" },
  { category: "deep_reef" as any, slug: "jellyfish", label: "Jellyfish", desc: "ethereal bell pulse" },
  { category: "deep_reef" as any, slug: "sea_urchin", label: "Sea Urchin", desc: "spine defense bristle" },
  { category: "deep_reef" as any, slug: "moray", label: "Moray", desc: "hidden jaw strike" },
  { category: "deep_reef" as any, slug: "barracuda", label: "Barracuda", desc: "silver flash attack" },
  { category: "deep_reef" as any, slug: "clownfish", label: "Clownfish", desc: "darting anemone dance" },
  { category: "deep_reef" as any, slug: "lionfish", label: "Lionfish", desc: "venomous fin spread" },
  { category: "deep_reef" as any, slug: "octopus", label: "Octopus", desc: "ink cloud escape" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [41, 21, 28, 30, 21, 30, 20, 26, 26, 10, 12, 18, 40, 23, 16, 11, 29, 22, 18, 8, 40, 7, 50, 15, 32, 29, 41, 7],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [4, 113, 70, 5, 78, 3, 108, 5, 111, 8, 23, 22, 19, 30, 22, 18, 10, 21, 19, 13, 40, 17, 19, 11],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [10, 16, 17, 26, 14, 24, 31, 5, 35, 26, 49, 18, 10, 14, 32, 22, 22, 26, 15, 27, 39, 18, 11, 8, 43, 18, 33, 21],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [3, 113, 49, 8, 93, 6, 90, 6, 85, 7, 45, 8, 120, 8, 25, 21, 40, 17, 31, 26, 12, 11, 22, 24, 32, 20, 16, 15, 23, 23],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [45, 25, 22, 46, 15, 15, 21, 32, 50, 17, 58, 50, 30, 12, 10, 18, 49, 8, 49, 42, 26, 44, 36, 21, 46, 11, 40, 24],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [38, 17, 47, 20, 28, 12, 17, 30, 14, 27, 23, 27, 26, 16, 42, 23, 13, 24, 21, 30, 19, 14, 12, 15, 27, 18, 28, 27],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [6, 74, 45, 3, 53, 4, 97, 4, 41, 4, 78, 8, 50, 7, 46, 8, 21, 13, 12, 17, 18, 10, 40, 23, 34, 26, 33, 10, 22, 18],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.51, gap: 1.99 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.72 },
  { slug: "steady", label: "Steady", vib: 1.27, gap: 1.35 },
  { slug: "surge", label: "Surge", vib: 1.7, gap: 1.22 },
  { slug: "fury", label: "Fury", vib: 2.24, gap: 0.91 },
  { slug: "apex", label: "Apex", vib: 2.65, gap: 0.71 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const deep_reefPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `dee-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);