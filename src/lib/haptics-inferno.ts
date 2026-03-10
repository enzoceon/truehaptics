import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * INFERNO COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 * Digital, atmospheric, and retro-futuristic patterns.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "pixel", slug: "8bit", label: "8-Bit", desc: "retro pixel art game feel" },
  { category: "pixel", slug: "sprite", label: "Sprite", desc: "animated sprite frame flicker" },
  { category: "synthwave", slug: "retro-synth", label: "Retro Synth", desc: "80s synthesizer arpeggios" },
  { category: "synthwave", slug: "vapor", label: "Vapor", desc: "vaporwave aesthetic pulse" },
  { category: "monsoon", slug: "downpour", label: "Downpour", desc: "relentless tropical rainfall" },
  { category: "monsoon", slug: "flash-flood", label: "Flash Flood", desc: "sudden water surge" },
  { category: "avalanche", slug: "snowslide", label: "Snowslide", desc: "mountain of snow cascading" },
  { category: "avalanche", slug: "icefall", label: "Icefall", desc: "frozen waterfall crumbling" },
  { category: "nebula_core", slug: "stardust", label: "Stardust", desc: "cosmic particle cloud birth" },
  { category: "nebula_core", slug: "dark-matter", label: "Dark Matter", desc: "invisible force field expansion" },
  { category: "cosmos", slug: "big-bang", label: "Big Bang", desc: "universe creation explosion" },
  { category: "cosmos", slug: "multiverse", label: "Multiverse", desc: "parallel reality intersection" },
];

const motifs: Motif[] = [
  {
    slug: "inf-blaze",
    label: "Blaze",
    desc: "fire spreading rapidly across surface",
    pattern: [5, 15, 10, 12, 18, 10, 28, 8, 42, 5, 60, 3, 80, 5, 55, 8, 35, 12, 20, 18],
  },
  {
    slug: "inf-pyroclast",
    label: "Pyroclast",
    desc: "volcanic debris cloud rushing forward",
    pattern: [50, 10, 40, 12, 55, 8, 45, 10, 60, 6, 50, 8, 70, 5, 55, 8, 40, 12],
  },
  {
    slug: "inf-ignite",
    label: "Ignite",
    desc: "sudden combustion from single spark",
    pattern: [3, 80, 5, 60, 100, 5, 70, 8, 45, 12, 30, 18, 20, 25, 12, 35],
  },
  {
    slug: "inf-smolder",
    label: "Smolder",
    desc: "slow burning ember with occasional flare",
    pattern: [8, 60, 5, 50, 8, 60, 12, 40, 8, 60, 5, 50, 15, 40, 25, 30, 8, 60],
  },
  {
    slug: "inf-eruption",
    label: "Eruption",
    desc: "pressure building to explosive release",
    pattern: [3, 30, 5, 25, 8, 20, 12, 15, 18, 10, 25, 8, 120, 3, 80, 5, 50, 10, 30, 15],
  },
  {
    slug: "inf-furnace",
    label: "Furnace",
    desc: "industrial furnace rhythmic heat blast",
    pattern: [40, 20, 35, 25, 40, 20, 35, 25, 50, 15, 45, 20, 50, 15, 45, 20, 60, 10],
  },
  {
    slug: "inf-phoenix",
    label: "Phoenix",
    desc: "death and rebirth in flame cycle",
    pattern: [60, 10, 45, 15, 30, 20, 18, 30, 10, 50, 5, 80, 3, 100, 5, 60, 15, 30, 30, 15, 50, 8],
  },
];

const grades: Grade[] = [
  { slug: "spark", label: "Spark", vib: 0.52, gap: 1.85 },
  { slug: "flame", label: "Flame", vib: 0.74, gap: 1.4 },
  { slug: "fire", label: "Fire", vib: 1.0, gap: 1.0 },
  { slug: "pyre", label: "Pyre", vib: 1.34, gap: 0.73 },
  { slug: "conflag", label: "Conflagration", vib: 1.78, gap: 0.53 },
  { slug: "supernova", label: "Supernova", vib: 2.35, gap: 0.37 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.014;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const infernoPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ifn-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
