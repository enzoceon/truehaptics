import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "symbiont", slug: "lichen", label: "Lichen", desc: "algae-fungus partnership" },
  { category: "symbiont", slug: "clownfish", label: "Clownfish", desc: "anemone mutualism" },
  { category: "parasite", slug: "mistletoe", label: "Mistletoe", desc: "tree-draining plant" },
  { category: "parasite", slug: "cordyceps", label: "Cordyceps", desc: "mind-controlling fungus" },
  { category: "mycorrhiza", slug: "root-net", label: "Root Net", desc: "underground fungal web" },
  { category: "mycorrhiza", slug: "spore-link", label: "Spore Link", desc: "mycelium signal chain" },
  { category: "pollinator", slug: "bee-dance", label: "Bee Dance", desc: "waggle dance signal" },
  { category: "pollinator", slug: "butterfly", label: "Butterfly", desc: "delicate wing landing" },
  { category: "ecosystem", slug: "food-chain", label: "Food Chain", desc: "predator-prey cycle" },
  { category: "ecosystem", slug: "decompose", label: "Decompose", desc: "nutrient recycling" },
];

const motifs: M[] = [
  { slug: "sym-bond", label: "Bond Form", desc: "connection establishing", pattern: [5, 25, 8, 22, 12, 18, 8, 22, 5, 25] },
  { slug: "sym-exchange", label: "Exchange", desc: "resource trading", pattern: [10, 15, 15, 10, 10, 15, 15, 10, 12, 13, 13, 12] },
  { slug: "sym-signal", label: "Chemical Signal", desc: "pheromone release", pattern: [3, 30, 5, 28, 3, 32, 5, 26, 3, 35] },
  { slug: "sym-colonize", label: "Colonize", desc: "spreading to new host", pattern: [5, 20, 8, 18, 12, 15, 18, 12, 25, 8, 35, 5] },
  { slug: "sym-pulse-s", label: "Life Pulse", desc: "biological rhythm", pattern: [15, 40, 12, 45, 15, 40, 12, 45, 18, 35] },
  { slug: "sym-weave", label: "Web Weave", desc: "interconnection building", pattern: [4, 12, 6, 10, 4, 14, 6, 8, 4, 16, 6, 6] },
  { slug: "sym-bloom-s", label: "Symbiotic Bloom", desc: "mutual flourishing", pattern: [8, 25, 10, 22, 14, 18, 20, 14, 28, 10, 38, 6] },
  { slug: "sym-detach", label: "Detach", desc: "separation event", pattern: [30, 10, 25, 15, 18, 22, 12, 30, 6, 45] },
  { slug: "sym-migrate", label: "Migrate", desc: "seasonal movement", pattern: [12, 18, 12, 18, 14, 16, 14, 16, 16, 14, 16, 14] },
  { slug: "sym-cocoon", label: "Cocoon Wrap", desc: "protective enclosure", pattern: [5, 15, 8, 12, 10, 10, 12, 8, 15, 6, 18, 4, 22, 3] },
  { slug: "sym-emerge", label: "Emerge", desc: "breaking free", pattern: [3, 50, 8, 30, 15, 20, 25, 10, 40, 5] },
];

const grades: G[] = [
  { slug: "micro-s", label: "Micro", vib: 0.5, gap: 1.88 },
  { slug: "meso", label: "Meso", vib: 0.78, gap: 1.35 },
  { slug: "macro-s", label: "Macro", vib: 1.0, gap: 1.0 },
  { slug: "biome", label: "Biome", vib: 1.4, gap: 0.68 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.012 + mi * 0.015;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const symbiosisPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sym-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} scale`,
    }))
  )
);
