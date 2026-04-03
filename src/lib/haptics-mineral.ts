import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "gemstone", slug: "diamond", label: "Diamond", desc: "hardest crystal clarity" },
  { category: "gemstone", slug: "sapphire", label: "Sapphire", desc: "deep blue brilliance" },
  { category: "alloy", slug: "bronze-mix", label: "Bronze Mix", desc: "copper-tin fusion" },
  { category: "alloy", slug: "damascus", label: "Damascus", desc: "folded steel layers" },
  { category: "ite_mineral", slug: "quartz-vein", label: "Quartz Vein", desc: "crystal formation line" },
  { category: "ite_mineral", slug: "mica-sheet", label: "Mica Sheet", desc: "layered silicate flake" },
  { category: "ite_mineral", slug: "feldspar", label: "Feldspar", desc: "rock-forming mineral" },
  { category: "ore_vein", slug: "copper-seam", label: "Copper Seam", desc: "metallic ore deposit" },
  { category: "ore_vein", slug: "gold-vein", label: "Gold Vein", desc: "precious metal streak" },
];

const motifs: M[] = [
  { slug: "min-fracture", label: "Fracture", desc: "crystal splitting", pattern: [3, 15, 30, 5, 25, 8, 20, 12] },
  { slug: "min-polish", label: "Polish", desc: "gem facet grinding", pattern: [8, 10, 8, 10, 10, 8, 10, 8, 12, 6] },
  { slug: "min-vein", label: "Vein Trace", desc: "following ore deposit", pattern: [5, 20, 8, 18, 5, 22, 10, 15, 5, 25] },
  { slug: "min-geode", label: "Geode Crack", desc: "hollow rock opening", pattern: [3, 40, 50, 8, 30, 12, 20, 18] },
  { slug: "min-smelt", label: "Smelting", desc: "ore melting down", pattern: [20, 12, 22, 10, 25, 8, 28, 6, 32, 4, 38, 3] },
  { slug: "min-chisel", label: "Chisel Strike", desc: "precise rock carving", pattern: [15, 25, 12, 28, 15, 25, 12, 28, 18, 22] },
  { slug: "min-pan", label: "Gold Pan", desc: "swirling sediment", pattern: [8, 15, 6, 18, 8, 15, 6, 18, 10, 12, 8, 15] },
  { slug: "min-crystal", label: "Crystal Grow", desc: "lattice formation", pattern: [3, 25, 4, 23, 5, 20, 7, 18, 10, 15, 14, 12] },
];

const grades: G[] = [
  { slug: "dust-m", label: "Dust", vib: 0.45, gap: 2.0 },
  { slug: "pebble", label: "Pebble", vib: 0.7, gap: 1.5 },
  { slug: "nugget", label: "Nugget", vib: 1.0, gap: 1.0 },
  { slug: "boulder-m", label: "Boulder", vib: 1.45, gap: 0.62 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.014;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mineralPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `min-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} density`,
    }))
  )
);
