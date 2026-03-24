import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * WRAITH SHADOW COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "wraith_shadow_cat" as any, slug: "soul_drain", label: "Soul Drain", desc: "life force extraction" },
  { category: "wraith_shadow_cat" as any, slug: "shadow_step", label: "Shadow Step", desc: "dimensional skip" },
  { category: "wraith_shadow_cat" as any, slug: "death_mark", label: "Death Mark", desc: "cursed target" },
  { category: "wraith_shadow_cat" as any, slug: "wail", label: "Wailing", desc: "sorrowful lament" },
  { category: "wraith_shadow_cat" as any, slug: "phase_through", label: "Phase Through", desc: "solid matter pass" },
  { category: "wraith_shadow_cat" as any, slug: "dark_mist", label: "Dark Mist", desc: "obscuring fog" },
  { category: "wraith_shadow_cat" as any, slug: "life_steal", label: "Life Steal", desc: "vampiric touch" },
  { category: "wraith_shadow_cat" as any, slug: "nightmare", label: "Nightmare", desc: "terror manifestation" },
  { category: "wraith_shadow_cat" as any, slug: "chill_touch", label: "Chill Touch", desc: "deathly cold grip" },
  { category: "wraith_shadow_cat" as any, slug: "necrotic", label: "Necrotic", desc: "decay acceleration" },
  { category: "wraith_shadow_cat" as any, slug: "haunt", label: "Haunt", desc: "persistent presence" },
  { category: "wraith_shadow_cat" as any, slug: "possess", label: "Possession", desc: "body takeover" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [11, 32, 17, 47, 21, 22, 32, 48, 34, 34, 34, 42, 56, 28, 61, 15, 35, 11, 33, 15, 25, 3, 50, 14, 39, 30],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [7, 8, 15, 6, 55, 13, 19, 16, 27, 29, 14, 5, 44, 37, 18, 6, 60, 7, 28, 22, 12, 17, 18, 24, 52, 24, 20, 40, 43, 15, 18, 47, 15, 4, 32, 11, 21, 42, 22, 34],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [26, 16, 19, 35, 42, 31, 5, 6, 8, 10, 18, 16, 47, 45, 33, 32, 49, 44, 23, 14, 59, 20, 27, 38, 31, 4, 36, 6],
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
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [15, 18, 36, 26, 13, 26, 18, 5, 48, 13, 29, 21, 17, 18, 12, 5, 18, 9, 34, 12, 44, 19, 40, 22, 10, 10, 42, 17],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [31, 22, 26, 7, 40, 21, 36, 27, 40, 17, 21, 18, 19, 30, 33, 10, 42, 20],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.49, gap: 1.94 },
  { slug: "murmur", label: "Murmur", vib: 0.91, gap: 1.66 },
  { slug: "steady", label: "Steady", vib: 1.35, gap: 1.29 },
  { slug: "surge", label: "Surge", vib: 1.64, gap: 1.0 },
  { slug: "fury", label: "Fury", vib: 2.19, gap: 0.73 },
  { slug: "apex", label: "Apex", vib: 2.7, gap: 0.44 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const wraith_shadowPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `wra-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);