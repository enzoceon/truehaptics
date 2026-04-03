import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "orchid", slug: "bloom", label: "Bloom", desc: "exotic flower opening" },
  { category: "orchid", slug: "petal-drop", label: "Petal Drop", desc: "soft petal falling" },
  { category: "bamboo", slug: "grove", label: "Grove", desc: "bamboo forest creak" },
  { category: "bamboo", slug: "shoot", label: "Shoot", desc: "rapid upward growth" },
  { category: "fern", slug: "unfurl", label: "Unfurl", desc: "fiddlehead uncurling" },
  { category: "fern", slug: "spore", label: "Spore", desc: "spore cloud release" },
  { category: "cactus", slug: "spine", label: "Spine", desc: "sharp needle prick" },
  { category: "cactus", slug: "desert-bloom", label: "Desert Bloom", desc: "rare cactus flower" },
  { category: "vine_climb", slug: "tendril", label: "Tendril", desc: "climbing vine reach" },
  { category: "vine_climb", slug: "canopy-weave", label: "Canopy Weave", desc: "interlocking vine roof" },
];

const motifs: M[] = [
  { slug: "bot-grow", label: "Growth", desc: "plant emerging", pattern: [3, 30, 5, 28, 8, 25, 12, 22, 18, 18, 25, 15] },
  { slug: "bot-photo", label: "Photosyn", desc: "light absorption", pattern: [5, 40, 8, 35, 5, 45, 8, 30, 5, 50] },
  { slug: "bot-root", label: "Root Dig", desc: "roots burrowing", pattern: [10, 15, 12, 13, 15, 10, 18, 8, 20, 6, 22, 5] },
  { slug: "bot-seed", label: "Seed Pop", desc: "seed pod bursting", pattern: [3, 60, 25, 8, 20, 10, 15, 15] },
  { slug: "bot-pollen", label: "Pollen Drift", desc: "airborne pollen cloud", pattern: [2, 20, 3, 18, 2, 22, 3, 16, 2, 24, 3, 14] },
  { slug: "bot-sap", label: "Sap Flow", desc: "slow viscous drip", pattern: [15, 80, 12, 90, 10, 100, 8, 110] },
  { slug: "bot-leaf", label: "Leaf Rustle", desc: "wind through leaves", pattern: [4, 12, 3, 14, 5, 10, 3, 16, 4, 12, 3, 14] },
  { slug: "bot-thorn", label: "Thorn Prick", desc: "sharp spine contact", pattern: [2, 5, 15, 3, 8, 2, 5, 18, 3] },
  { slug: "bot-moss", label: "Moss Spread", desc: "carpet of moss growing", pattern: [3, 35, 4, 32, 5, 30, 6, 28, 7, 25, 8, 22] },
  { slug: "bot-nectar", label: "Nectar Drop", desc: "sweet liquid bead", pattern: [5, 50, 3, 55, 5, 50, 3, 60, 8, 40] },
  { slug: "bot-wilt", label: "Wilt Fade", desc: "flower wilting slow", pattern: [25, 20, 22, 25, 18, 30, 15, 38, 10, 48, 6, 60] },
  { slug: "bot-sprout", label: "Sprout Push", desc: "seedling breaking soil", pattern: [5, 25, 8, 22, 12, 18, 18, 14, 25, 10] },
];

const grades: G[] = [
  { slug: "seedling", label: "Seedling", vib: 0.45, gap: 2.0 },
  { slug: "sapling", label: "Sapling", vib: 0.7, gap: 1.45 },
  { slug: "mature", label: "Mature", vib: 1.0, gap: 1.0 },
  { slug: "ancient-b", label: "Ancient", vib: 1.5, gap: 0.58 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.014 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const botanicalPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `bot-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} growth`,
    }))
  )
);
