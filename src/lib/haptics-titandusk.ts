import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TITANDUSK COLLECTION - 1716 presets (156/category)
 * 11 themes × 13 motifs × 12 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "titan_dusk_set" as any, slug: "dset", label: "Titan Dusk", desc: "giant twilight fall" },
  { category: "titan_shadow_walk" as any, slug: "swlk", label: "Titan Shadow", desc: "massive shadow step" },
  { category: "titan_roar" as any, slug: "roar", label: "Titan Roar", desc: "colossal voice boom" },
  { category: "titan_grip" as any, slug: "grip", label: "Titan Grip", desc: "immense hand crush" },
  { category: "titan_step" as any, slug: "step", label: "Titan Step", desc: "ground shaking stride" },
  { category: "titan_slumber" as any, slug: "slum", label: "Titan Slumber", desc: "sleeping giant breath" },
  { category: "titan_wake" as any, slug: "wake", label: "Titan Wake", desc: "awakening giant rise" },
  { category: "titan_crown_peak" as any, slug: "crwn", label: "Titan Crown", desc: "mountain peak ruler" },
  { category: "titan_bone" as any, slug: "bone", label: "Titan Bone", desc: "ancient giant remains" },
  { category: "titan_blood_flow" as any, slug: "bldf", label: "Titan Blood", desc: "giant life current" },
  { category: "titan_armor" as any, slug: "armr", label: "Titan Armor", desc: "massive plate vibration" },
];

const motifs: M[] = [
  { slug: "colossaltread", label: "Colossal Tread", pattern: [9,36,31,15,53,29,20,8,42,22,9,36,31], desc: "single giant footfall pressing into dusk" },
  { slug: "duskdescent", label: "Dusk Descent", pattern: [22,10,44,24,11,38,33,17,55,31,22,10,44,24,11,38], desc: "evening weight settling over a titan frame" },
  { slug: "crownshadow", label: "Crown Shadow", pattern: [35,19,57,33,24,12,46,26,13,5,35,19,57], desc: "high silhouette stretching over the horizon" },
  { slug: "stoneyawn", label: "Stone Yawn", pattern: [48,28,15,7,37,21,4,35,26,14,48,28,15,7,37,21], desc: "ancient giant shifting after a long stillness" },
  { slug: "earthweight", label: "Earth Weight", pattern: [6,37,28,16,50,30,17,9,39,23,6,37,28], desc: "massive pressure driving into the ground" },
  { slug: "giantpulse", label: "Giant Pulse", pattern: [19,11,41,25,8,4,30,18,52,32,19,11,41,25,8,4], desc: "slow life force beating through a vast body" },
  { slug: "ruinshift", label: "Ruin Shift", pattern: [32,20,54,34,21,13,43,27,10,6,32,20,54], desc: "fallen stone moving under forgotten strength" },
  { slug: "graveecho", label: "Grave Echo", pattern: [45,29,12,8,34,22,56,36,23,15,45,29,12,8,34,22], desc: "old titan memory rolling back from the dark" },
  { slug: "monolithlean", label: "Monolith Lean", pattern: [3,38,25,17,47,31,14,10,36,24,3,38,25], desc: "towering form tilting with restrained force" },
  { slug: "duskroar", label: "Dusk Roar", pattern: [16,12,38,26,5,5,27,19,49,33,16,12,38,26,5,5], desc: "twilight bellow breaking over empty land" },
  { slug: "horizonstomp", label: "Horizon Stomp", pattern: [29,21,51,35,18,14,40,28,7,7,29,21,51], desc: "far-off impact rolling from edge to edge" },
  { slug: "titanbreath", label: "Titan Breath", pattern: [42,30,9,9,31,23,53,37,20,16,42,30,9,9,31,23], desc: "deep exhale from something too large to see fully" },
  { slug: "agesettle", label: "Age Settle", pattern: [55,4,22,18,44,32,11,11,33,25,55,4,22], desc: "weight of centuries lowering into stillness" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.736 },
  { slug: "g2", label: "Feather", scale: 0.973 },
  { slug: "g3", label: "Light", scale: 1.209 },
  { slug: "g4", label: "Soft", scale: 1.445 },
  { slug: "g5", label: "Gentle", scale: 1.682 },
  { slug: "g6", label: "Mild", scale: 1.918 },
  { slug: "g7", label: "Moderate", scale: 2.155 },
  { slug: "g8", label: "Medium", scale: 2.391 },
  { slug: "g9", label: "Standard", scale: 2.627 },
  { slug: "g10", label: "Balanced", scale: 2.864 },
  { slug: "g11", label: "Firm", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const titanduskPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ttd-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);