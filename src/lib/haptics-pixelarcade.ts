import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PIXEL ARCADE COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "pixel_arcade_cat" as any, slug: "coin_insert", label: "Coin Insert", desc: "arcade credit clink" },
  { category: "pixel_arcade_cat" as any, slug: "power_pellet", label: "Power Pellet", desc: "invincibility grab" },
  { category: "pixel_arcade_cat" as any, slug: "ghost_chase", label: "Ghost Chase", desc: "pursuit tension" },
  { category: "pixel_arcade_cat" as any, slug: "level_warp", label: "Level Warp", desc: "zone transition" },
  { category: "pixel_arcade_cat" as any, slug: "extra_life", label: "Extra Life", desc: "bonus award" },
  { category: "pixel_arcade_cat" as any, slug: "high_score", label: "High Score", desc: "record achievement" },
  { category: "pixel_arcade_cat" as any, slug: "joystick_click", label: "Joystick Click", desc: "directional input" },
  { category: "pixel_arcade_cat" as any, slug: "button_mash", label: "Button Mash", desc: "rapid fire input" },
  { category: "pixel_arcade_cat" as any, slug: "game_over", label: "Game Over", desc: "defeat sequence" },
  { category: "pixel_arcade_cat" as any, slug: "continue_countdown", label: "Continue", desc: "countdown urgency" },
  { category: "pixel_arcade_cat" as any, slug: "bonus_stage", label: "Bonus Stage", desc: "special reward zone" },
  { category: "pixel_arcade_cat" as any, slug: "character_select", label: "Character Select", desc: "roster choice" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [15, 26, 16, 29, 50, 9, 10, 8, 29, 12, 50, 26, 48, 18, 44, 10, 28, 14],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [6, 70, 114, 4, 86, 7, 103, 8, 93, 4, 116, 6, 75, 8, 37, 26, 15, 28, 36, 29, 10, 10, 17, 13, 29, 27, 27, 21, 24, 27],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [55, 26, 21, 14, 49, 9, 10, 26, 7, 49, 38, 26, 19, 38, 8, 43, 51, 42, 10, 37, 39, 24, 10, 6, 21, 34, 7, 43, 46, 8, 34, 25],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [37, 8, 11, 10, 16, 47, 53, 46, 27, 8, 36, 28, 53, 40, 33, 5, 6, 6, 42, 28, 37, 11, 50, 33, 10, 34, 16, 11, 44, 20, 40, 32, 18, 15, 29, 6],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [5, 73, 46, 7, 63, 7, 95, 5, 116, 4, 61, 8, 71, 4, 63, 4, 15, 23, 27, 18, 15, 23, 30, 29, 39, 14, 36, 14, 33, 19, 21, 11],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [28, 27, 18, 4, 52, 26, 17, 22, 42, 19, 50, 16, 42, 42, 50, 18, 27, 18, 55, 28, 50, 35, 45, 30, 27, 50, 40, 40, 60, 32, 27, 45, 29, 20, 45, 9, 36, 8, 11, 20],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.5, gap: 1.7 },
  { slug: "murmur", label: "Murmur", vib: 0.92, gap: 1.4 },
  { slug: "steady", label: "Steady", vib: 1.28, gap: 1.15 },
  { slug: "surge", label: "Surge", vib: 1.57, gap: 0.81 },
  { slug: "fury", label: "Fury", vib: 1.98, gap: 0.55 },
  { slug: "apex", label: "Apex", vib: 2.6, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const pixel_arcadePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pix-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);