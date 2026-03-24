import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SPECTRAL HAUNT COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "spectral_haunt_cat" as any, slug: "door_creak", label: "Door Creak", desc: "slow hinge groan" },
  { category: "spectral_haunt_cat" as any, slug: "footstep_empty", label: "Empty Footstep", desc: "nobody there" },
  { category: "spectral_haunt_cat" as any, slug: "chandelier", label: "Chandelier Swing", desc: "suspended motion" },
  { category: "spectral_haunt_cat" as any, slug: "mirror_crack", label: "Mirror Crack", desc: "reflective fracture" },
  { category: "spectral_haunt_cat" as any, slug: "clock_stop", label: "Clock Stop", desc: "time freeze" },
  { category: "spectral_haunt_cat" as any, slug: "painting_eyes", label: "Painting Eyes", desc: "watching feeling" },
  { category: "spectral_haunt_cat" as any, slug: "music_box", label: "Music Box", desc: "unwound melody" },
  { category: "spectral_haunt_cat" as any, slug: "stair_creak", label: "Stair Creak", desc: "weight on old wood" },
  { category: "spectral_haunt_cat" as any, slug: "curtain_move", label: "Curtain Move", desc: "windless fabric shift" },
  { category: "spectral_haunt_cat" as any, slug: "temperature", label: "Temperature Drop", desc: "sudden cold" },
  { category: "spectral_haunt_cat" as any, slug: "whisper", label: "Wall Whisper", desc: "source-less voice" },
  { category: "spectral_haunt_cat" as any, slug: "light_flicker", label: "Light Flicker", desc: "electrical anomaly" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [8, 87, 52, 5, 79, 3, 77, 5, 41, 8, 76, 6, 30, 23, 29, 25, 28, 20, 18, 27, 33, 27, 24, 12, 25, 12, 30, 24],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [17, 9, 38, 11, 27, 9, 46, 9, 19, 17, 34, 17, 28, 8, 14, 27, 41, 14, 11, 25, 45, 25, 12, 23],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [17, 17, 30, 21, 27, 17, 35, 6, 16, 8, 18, 20, 28, 21, 41, 10, 43, 20, 46, 6, 12, 27, 19, 28],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [5, 29, 45, 37, 46, 22, 27, 10, 60, 12, 60, 16, 42, 5, 56, 31, 14, 30, 54, 43, 48, 44, 28, 23, 40, 26, 38, 22, 40, 11, 34, 50, 18, 33],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.52, gap: 1.87 },
  { slug: "murmur", label: "Murmur", vib: 0.91, gap: 1.56 },
  { slug: "steady", label: "Steady", vib: 1.25, gap: 1.3 },
  { slug: "surge", label: "Surge", vib: 1.66, gap: 0.88 },
  { slug: "fury", label: "Fury", vib: 2.18, gap: 0.77 },
  { slug: "apex", label: "Apex", vib: 2.36, gap: 0.31 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const spectral_hauntPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `spe-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);