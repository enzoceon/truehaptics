import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * OBSIDIANRIFT COLLECTION - 196 unique haptic presets
 * 7 themes x 7 motifs x 4 grades = 196 (28/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "obsidian_rift" as any, slug: "void_crack", label: "Void Crack", desc: "deep obsidian fracture" },
  { category: "obsidian_chasm" as any, slug: "abyss_call", label: "Abyss Call", desc: "calling from the abyss" },
  { category: "obsidian_shard" as any, slug: "glass_edge", label: "Glass Edge", desc: "razor volcanic glass" },
  { category: "obsidian_mirror" as any, slug: "dark_reflect", label: "Dark Reflect", desc: "shadowed reflection" },
  { category: "obsidian_pillar" as any, slug: "stone_column", label: "Stone Column", desc: "towering basalt pillar" },
  { category: "obsidian_vein" as any, slug: "magma_thread", label: "Magma Thread", desc: "molten rock vein" },
  { category: "obsidian_throne" as any, slug: "dark_seat", label: "Dark Seat", desc: "volcanic throne room" },
];

const motifs: M[] = [
  { slug: "fracture", label: "Fracture", desc: "splitting stone", pattern: [5,35,12,28,20,22,30,18,15,25] },
  { slug: "grind", label: "Grind", desc: "stone against stone", pattern: [8,12,8,12,8,12,15,10,20,8,25,6] },
  { slug: "shockwave", label: "Shockwave", desc: "seismic blast", pattern: [40,8,30,12,22,16,15,20,10,25] },
  { slug: "echo-deep", label: "Deep Echo", desc: "cavernous resonance", pattern: [10,50,8,45,6,40,5,35,4,30] },
  { slug: "rumble", label: "Rumble", desc: "underground tremor", pattern: [15,10,18,8,22,6,28,5,35,4,42,3] },
  { slug: "collapse", label: "Collapse", desc: "structure falling", pattern: [45,5,35,8,28,12,20,15,12,20,8,25] },
  { slug: "polish", label: "Polish", desc: "smooth glass surface", pattern: [3,20,5,18,3,22,5,16,3,24] },
];

const grades: G[] = [
  { slug: "chip", label: "Chip", vib: 0.48, gap: 1.92 },
  { slug: "slab", label: "Slab", vib: 0.78, gap: 1.45 },
  { slug: "block", label: "Block", vib: 1.15, gap: 1.05 },
  { slug: "monolith", label: "Monolith", vib: 1.55, gap: 0.72 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const obsidianRiftPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `obr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
