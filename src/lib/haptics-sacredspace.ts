import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SACRED SPACE COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "sacred_space_cat" as any, slug: "meditation_bell", label: "Meditation Bell", desc: "session marker" },
  { category: "sacred_space_cat" as any, slug: "singing_bowl", label: "Singing Bowl", desc: "resonant overtone" },
  { category: "sacred_space_cat" as any, slug: "prayer_beads", label: "Prayer Beads", desc: "repetition count" },
  { category: "sacred_space_cat" as any, slug: "mantra", label: "Mantra", desc: "chanted syllable" },
  { category: "sacred_space_cat" as any, slug: "gong_strike", label: "Gong Strike", desc: "deep resonance" },
  { category: "sacred_space_cat" as any, slug: "wind_chime_sacred", label: "Wind Chime", desc: "random harmony" },
  { category: "sacred_space_cat" as any, slug: "water_feature", label: "Water Feature", desc: "fountain flow" },
  { category: "sacred_space_cat" as any, slug: "flame_flicker", label: "Flame Flicker", desc: "candle meditation" },
  { category: "sacred_space_cat" as any, slug: "breathing_guide", label: "Breathing Guide", desc: "inhale exhale" },
  { category: "sacred_space_cat" as any, slug: "zen_garden", label: "Zen Garden", desc: "rake pattern" },
  { category: "sacred_space_cat" as any, slug: "temple_drum", label: "Temple Drum", desc: "ceremonial beat" },
  { category: "sacred_space_cat" as any, slug: "om_vibration", label: "Om Vibration", desc: "universal sound" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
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
    pattern: [45, 33, 40, 39, 25, 3, 58, 11, 22, 4, 29, 10, 18, 27, 15, 31, 24, 6, 57, 47, 46, 36, 11, 27, 29, 24, 20, 31, 40, 7, 30, 48],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [6, 71, 47, 7, 110, 7, 52, 7, 45, 8, 55, 8, 27, 29, 31, 22, 37, 21, 10, 21, 37, 12, 21, 10],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [22, 11, 54, 45, 21, 49, 55, 7, 34, 34, 26, 30, 41, 6, 15, 24, 31, 33, 8, 15, 60, 40, 10, 16, 27, 26, 57, 42, 17, 49],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [23, 12, 31, 18, 38, 4, 5, 22, 57, 37, 10, 8, 27, 40, 47, 21, 33, 32, 25, 21, 60, 28, 58, 10],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.9 },
  { slug: "murmur", label: "Murmur", vib: 0.9, gap: 1.57 },
  { slug: "steady", label: "Steady", vib: 1.41, gap: 1.4 },
  { slug: "surge", label: "Surge", vib: 1.75, gap: 1.12 },
  { slug: "fury", label: "Fury", vib: 1.99, gap: 0.81 },
  { slug: "apex", label: "Apex", vib: 2.56, gap: 0.43 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const sacred_spacePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sac-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);