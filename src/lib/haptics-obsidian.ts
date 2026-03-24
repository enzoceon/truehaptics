import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "basalt", slug: "columnar", label: "Columnar", desc: "hexagonal basalt column formation" },
  { category: "basalt", slug: "flow-rock", label: "Flow Rock", desc: "cooled lava flow texture" },
  { category: "pumice", slug: "float-stone", label: "Float Stone", desc: "porous volcanic rock on water" },
  { category: "pumice", slug: "abrasion", label: "Abrasion", desc: "rough pumice surface grinding" },
  { category: "geothermal", slug: "geyser", label: "Geyser", desc: "superheated water eruption" },
  { category: "geothermal", slug: "hot-spring", label: "Hot Spring", desc: "mineral-rich thermal pool bubbling" },
  { category: "lava_rock", slug: "aa-flow", label: "Aa Flow", desc: "rough jagged lava surface" },
  { category: "lava_rock", slug: "pahoehoe", label: "Pahoehoe", desc: "smooth ropey lava texture" },
  { category: "obsidian_glass", slug: "volcanic-edge", label: "Volcanic Edge", desc: "razor-sharp obsidian blade" },
  { category: "obsidian_glass", slug: "mirror-black", label: "Mirror Black", desc: "perfectly smooth volcanic glass" },
];

const motifs: M[] = [
  { slug: "obs-fracture", label: "Fracture", desc: "rock splitting along crystal planes", pattern: [60, 5, 3, 40, 50, 8, 3, 35, 40, 10] },
  { slug: "obs-crystallize", label: "Crystallize", desc: "minerals forming geometric structures", pattern: [5, 30, 8, 28, 12, 25, 16, 22, 20, 20, 16, 22, 12, 25] },
  { slug: "obs-eruption", label: "Eruption", desc: "volcanic material exploding upward", pattern: [8, 20, 12, 15, 20, 10, 35, 8, 55, 5, 80, 3, 120, 5, 80, 8] },
  { slug: "obs-cool", label: "Cool Down", desc: "molten material slowly solidifying", pattern: [45, 15, 40, 18, 35, 22, 30, 25, 25, 30, 20, 35, 15, 40] },
  { slug: "obs-tremor", label: "Tremor", desc: "seismic micro-vibrations", pattern: [8, 8, 10, 6, 12, 5, 8, 8, 10, 6, 12, 5, 8, 8, 10, 6] },
  { slug: "obs-magma-pulse", label: "Magma Pulse", desc: "rhythmic magma chamber pressure", pattern: [25, 40, 30, 35, 35, 30, 40, 25, 35, 30, 30, 35, 25, 40] },
  { slug: "obs-vent", label: "Vent", desc: "gas escaping through volcanic vent", pattern: [3, 10, 5, 8, 8, 6, 12, 5, 8, 6, 5, 8, 3, 10, 5, 8, 8, 6] },
  { slug: "obs-collapse", label: "Collapse", desc: "caldera roof caving inward", pattern: [80, 8, 60, 12, 45, 15, 80, 5, 55, 10, 40, 15, 30, 20] },
  { slug: "obs-fumarole", label: "Fumarole", desc: "sulfurous steam venting", pattern: [10, 25, 8, 30, 12, 22, 8, 30, 10, 25, 15, 20, 10, 25, 8, 30] },
  { slug: "obs-tephra", label: "Tephra", desc: "volcanic fragments raining down", pattern: [15, 12, 8, 15, 20, 10, 12, 12, 25, 8, 10, 14, 18, 10, 8, 15, 22, 8] },
];

const grades: G[] = [
  { slug: "ash", label: "Ash", vib: 0.5, gap: 1.9 },
  { slug: "cinder", label: "Cinder", vib: 0.75, gap: 1.4 },
  { slug: "rock", label: "Rock", vib: 1.0, gap: 1.0 },
  { slug: "magma", label: "Magma", vib: 1.4, gap: 0.68 },
  { slug: "core", label: "Core", vib: 2.0, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.017 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const obsidianPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `obs-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
