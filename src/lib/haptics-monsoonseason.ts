import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MONSOON SEASON COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "monsoon_season_cat" as any, slug: "first_rain", label: "First Rain", desc: "parched earth release" },
  { category: "monsoon_season_cat" as any, slug: "deluge", label: "Deluge", desc: "overwhelming downpour" },
  { category: "monsoon_season_cat" as any, slug: "flash_flood", label: "Flash Flood", desc: "rapid water rise" },
  { category: "monsoon_season_cat" as any, slug: "mud_slide", label: "Mudslide", desc: "saturated earth flow" },
  { category: "monsoon_season_cat" as any, slug: "thunder_sheet", label: "Thunder Sheet", desc: "monsoon lightning" },
  { category: "monsoon_season_cat" as any, slug: "gutter_rush", label: "Gutter Rush", desc: "street water flow" },
  { category: "monsoon_season_cat" as any, slug: "roof_drum", label: "Roof Drum", desc: "rain on corrugated metal" },
  { category: "monsoon_season_cat" as any, slug: "puddle_splash", label: "Puddle Splash", desc: "foot impact burst" },
  { category: "monsoon_season_cat" as any, slug: "drain_swirl", label: "Drain Swirl", desc: "water vortex exit" },
  { category: "monsoon_season_cat" as any, slug: "mist_after", label: "Mist After", desc: "post-rain humidity" },
  { category: "monsoon_season_cat" as any, slug: "river_swell", label: "River Swell", desc: "waterway expansion" },
  { category: "monsoon_season_cat" as any, slug: "rainbow_break", label: "Rainbow Break", desc: "spectrum appearance" },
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
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [6, 41, 12, 52, 10, 26, 32, 33, 39, 24, 40, 10, 22, 12, 28, 28, 20, 21, 62, 3, 33, 17, 91, 3, 55, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [8, 56, 12, 39, 24, 38, 16, 18, 16, 38, 28, 23, 45, 36, 50, 6, 29, 18, 34, 33, 49, 9, 47, 8, 60, 4],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [35, 3, 30, 36, 16, 19, 29, 34, 39, 39, 24, 28, 39, 31, 55, 18, 22, 20, 53, 32, 15, 25, 10, 27, 14, 23, 16, 36, 6, 10],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [7, 50, 18, 41, 13, 50, 23, 38, 40, 32, 20, 44, 46, 25, 25, 26, 27, 19, 41, 13, 56, 3, 25, 10, 65, 9, 109, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [3, 85, 104, 5, 75, 8, 67, 8, 74, 4, 112, 4, 17, 10, 27, 14, 27, 15, 17, 28, 10, 18, 15, 27, 20, 26, 39, 21],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.59, gap: 1.84 },
  { slug: "murmur", label: "Murmur", vib: 1.02, gap: 1.53 },
  { slug: "steady", label: "Steady", vib: 1.47, gap: 1.3 },
  { slug: "surge", label: "Surge", vib: 1.71, gap: 0.88 },
  { slug: "fury", label: "Fury", vib: 2.12, gap: 0.71 },
  { slug: "apex", label: "Apex", vib: 2.81, gap: 0.41 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const monsoon_seasonPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mon-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);