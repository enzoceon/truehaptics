import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VOLCANICHEART COLLECTION - 224 unique haptic presets
 * 7 themes x 8 motifs x 4 grades = 224 (32/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "volcanic_magma_core" as any, slug: "magma_pulse", label: "Magma Pulse", desc: "molten earth heartbeat" },
  { category: "volcanic_caldera" as any, slug: "caldera_rim", label: "Caldera Rim", desc: "crater edge tremor" },
  { category: "volcanic_vent" as any, slug: "vent_steam", label: "Vent Steam", desc: "steam escape burst" },
  { category: "volcanic_tephra" as any, slug: "tephra_fall", label: "Tephra Fall", desc: "airborne rock rain" },
  { category: "volcanic_lahar" as any, slug: "lahar_flow", label: "Lahar Flow", desc: "volcanic mudflow" },
  { category: "volcanic_fumarole" as any, slug: "fum_hiss", label: "Fumarole Hiss", desc: "gas emission" },
  { category: "volcanic_obsidian_flow" as any, slug: "obs_cool", label: "Obsidian Cool", desc: "glass forming" },
];

const motifs: M[] = [
  { slug: "erupt", label: "Erupt", desc: "explosive release", pattern: [5,20,15,15,30,10,50,6,70,4,50,8,30,12] },
  { slug: "flow-v", label: "Lava Flow", desc: "molten movement", pattern: [10,12,12,10,15,8,18,6,22,5,25,4,28,3] },
  { slug: "tremor-v", label: "Tremor", desc: "pre-eruption shake", pattern: [5,15,8,12,5,18,8,10,5,20,8,8] },
  { slug: "bomb", label: "Lava Bomb", desc: "ejected molten rock", pattern: [45,8,30,15,20,20,12,28,8,35] },
  { slug: "cool", label: "Cool", desc: "solidifying lava", pattern: [25,18,22,20,18,22,15,25,12,28,10,30] },
  { slug: "gas", label: "Gas Release", desc: "sulfurous emission", pattern: [3,8,5,6,8,4,12,3,8,5,5,8,3,10] },
  { slug: "quake-v", label: "Quake", desc: "volcanic earthquake", pattern: [20,8,15,10,25,6,18,8,30,5,22,7] },
  { slug: "plume", label: "Ash Plume", desc: "rising cloud", pattern: [5,25,8,22,12,18,18,15,25,12,35,8] },
];

const grades: G[] = [
  { slug: "dormant", label: "Dormant", vib: 0.48, gap: 1.95 },
  { slug: "active-v", label: "Active", vib: 0.82, gap: 1.4 },
  { slug: "erupting", label: "Erupting", vib: 1.2, gap: 0.95 },
  { slug: "cataclysm", label: "Cataclysm", vib: 1.7, gap: 0.52 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const volcanicHeartPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vlh-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
