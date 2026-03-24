import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * IRON FORGE COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "iron_forge_cat" as any, slug: "anvil_strike", label: "Anvil Strike", desc: "hammer on hot metal" },
  { category: "iron_forge_cat" as any, slug: "bellows", label: "Bellows", desc: "air feed pump" },
  { category: "iron_forge_cat" as any, slug: "quench", label: "Quench", desc: "hot metal in water" },
  { category: "iron_forge_cat" as any, slug: "draw_out", label: "Draw Out", desc: "stretching heated bar" },
  { category: "iron_forge_cat" as any, slug: "fold", label: "Fold", desc: "layering steel" },
  { category: "iron_forge_cat" as any, slug: "grind", label: "Grindstone", desc: "sharpening edge" },
  { category: "iron_forge_cat" as any, slug: "temper", label: "Temper", desc: "heat treatment cycle" },
  { category: "iron_forge_cat" as any, slug: "riveting", label: "Riveting", desc: "joining metal plates" },
  { category: "iron_forge_cat" as any, slug: "welding_arc", label: "Welding Arc", desc: "fusion flash" },
  { category: "iron_forge_cat" as any, slug: "casting", label: "Casting", desc: "molten pour into mold" },
  { category: "iron_forge_cat" as any, slug: "slag", label: "Slag Tap", desc: "waste metal drain" },
  { category: "iron_forge_cat" as any, slug: "forge_fire", label: "Forge Fire", desc: "roaring hearth" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [51, 22, 5, 44, 12, 50, 13, 33, 35, 18, 22, 29, 42, 30, 60, 39, 9, 31, 9, 23, 53, 36, 25, 34, 8, 38, 56, 36, 11, 28, 33, 13, 48, 37, 28, 12, 36, 38, 10, 35],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [7, 73, 91, 7, 73, 8, 87, 6, 45, 6, 120, 3, 90, 8, 69, 5, 113, 8, 10, 23, 20, 19, 17, 21, 25, 23],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [29, 28, 12, 26, 34, 17, 16, 6, 28, 6, 20, 15, 26, 6, 41, 6, 19, 13, 42, 19, 11, 24, 48, 10, 40, 12, 45, 20],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [8, 95, 89, 7, 77, 5, 89, 7, 45, 8, 53, 4, 120, 5, 85, 7, 13, 21, 34, 24, 18, 19, 28, 18, 34, 16, 15, 24],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [15, 48, 6, 39, 27, 51, 25, 43, 33, 20, 32, 37, 59, 23, 49, 17, 50, 3, 33, 38],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [7, 67, 87, 6, 119, 8, 104, 6, 94, 6, 22, 22, 16, 23, 15, 30, 13, 28],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.53, gap: 1.88 },
  { slug: "murmur", label: "Murmur", vib: 0.95, gap: 1.57 },
  { slug: "steady", label: "Steady", vib: 1.32, gap: 1.25 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 0.99 },
  { slug: "fury", label: "Fury", vib: 1.97, gap: 0.74 },
  { slug: "apex", label: "Apex", vib: 2.76, gap: 0.41 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const iron_forgePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `iro-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);